import config from 'config';
import { convertToPageUrl, formatNumber } from "helpers/utils/string";
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, chart } from "highcharts";
import sharedContext from 'modules/Shared/Context';
import { TColumnChartProps } from 'modules/Shared/Models/Chart';
import { useContext, useEffect, useRef, useState } from "react";
import ReactDOMServer from 'react-dom/server';
import { useTranslation } from 'react-i18next';
import ChartContainer from "../ChartContainer";
import ComingSoon from '../ComingSoon';
import CustomLink from '../CustomLink';

const MARGIN_FIRST_AND_LAST_FOR_TOOLTIP = 30;
const THRESHOLD_HEIGHT_TOOLTIP = 60;

const ColumnStackedChart = ({
  id,
  className = '',
  seriesData = [],
  loading,
  height = 400,
  mobileHeight = 335,
  rotation = -45,
  customTooltip,
  onChartReady,
  pointWidth = 10,
  visibleDataLabels = false,
  yAxisLabelVisible = true,
  isPercentageValue,
}: Omit<TColumnChartProps, 'data'> & {
  seriesData: {
    name: string;
    color?: string;
    data: { value: number;[key: string]: any }[];
  }[];
}) => {
  const sharedCtx = useContext(sharedContext);
  const chartRef = useRef<StockChart | null>(null);
  const [statusComingSoonModal, setOpenComingSoonModal] = useState(false);
  const toggleModalComingSoon = () => setOpenComingSoonModal((prev) => !prev);
  const { t } = useTranslation();

  const categories =
    seriesData[0]?.data?.map((item) => item.label) || [];

  const allValues = seriesData.flatMap((series) =>
    series.data.map((item) => item.value)
  );

  useEffect(() => {
    const chartInstance = chart({
      chart: {
        renderTo: id,
        backgroundColor: 'var(--bg)',
        type: 'column',
        spacingBottom: -13,
        style: { fontFamily: 'inherit' },
        zooming: { mouseWheel: { enabled: false } },
        events: {
          render: function () {
            const labels = this.xAxis[0]?.ticks;
            Object.keys(labels).forEach((tick) => {
              const label: any = labels[tick].label;
              const currentCategory = label?.textStr;
              const item = seriesData[0].data.find((d) =>
                currentCategory?.includes(d.label)
              );
              if (label?.element && item?.isComingSoon) {
                label.element.addEventListener('click', toggleModalComingSoon);
              }
            });
          },
        },
      },
      title: { text: '' },
      credits: { enabled: false },
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        outside: false,
        positioner(labelWidth, labelHeight, point: any) {
          const hoverPoint = this.chart.hoverPoint as any;
          const tooltipX =
            this.chart.plotLeft +
            point.plotX -
            labelWidth / 3 +
            (hoverPoint?.index === 0
              ? MARGIN_FIRST_AND_LAST_FOR_TOOLTIP
              : hoverPoint?.index === categories.length - 1
                ? -MARGIN_FIRST_AND_LAST_FOR_TOOLTIP
                : 0);

          const tooltipY =
            point.negative || point.y < 0
              ? this.chart.plotTop + point.plotY - labelHeight - 10
              : this.chart.plotTop + point.plotY + 10;

          return { x: tooltipX, y: tooltipY };
        },
        formatter() {
          const firstPoint = this.points?.[0]?.point as any;
          if (!firstPoint) return '';
          const tooltipHtml = chartTooltipWrapper(
            customTooltip
              ? customTooltip(this.points?.map(item => ({ ...item, label: item.key })) as any, this.y)
              : ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
     <div style="width:100%;display:flex;justify-content:space-between;">   <span style="color:var(--green)">
    ${formatNumber(this.points?.[0].y ?? 0, {
                prefix: '',
              })}
    </span><span>${t('buyOption')}</span></div>
    <div style="width:100%;display:flex;justify-content:space-between;">   <span style="color:var(--red)">
    ${formatNumber(this.points?.[1].y ?? 0, {
                prefix: '',
              })}
    </span><span>${t('sellOption')}</span></div>
   </div>
    `,
            sharedCtx.theme
          );
          return tooltipHtml;
        },
      },
      xAxis: {
        categories,
        crosshair: true,
        lineColor: 'var(--border)',
        labels: {
          rotation,
          align: 'center',
          useHTML: true,
          y: 30,
          style: {
            fontSize: '.75rem',
            color: 'var(--blue)',
            cursor: 'pointer',
          },
          formatter(this: any) {
            const currentCategory = this.value;
            const currentData = seriesData[0].data.find(
              (item) => item.label === currentCategory
            );
            if (!currentData) return this.value.toString();

            const Element = currentData.isComingSoon ? 'span' : CustomLink;
            const label = (
              <Element
                style={{
                  textDecoration: 'none',
                  color: 'var(--blue)',
                  borderRadius: '8px',
                  fontSize: '.8125rem',
                  padding: '4px 10px',
                  backgroundColor: currentData.hasCombine
                    ? 'var(--hover)'
                    : 'unset',
                }}
                target="_self"
                href={convertToPageUrl(currentData.pageUrl)}
              >
                {this.value}
              </Element>
            );
            return ReactDOMServer.renderToString(label);
          },
        },
      },
      legend: { enabled: false },
      yAxis: {
        title: { text: '' },

        labels: {
          enabled: yAxisLabelVisible,
          formatter() {
            return isPercentageValue
              ? `<div style=font-size:.8125rem>${this.value}%</div>`
              : `<div style=font-size:.8125rem>${formatNumber(Number(this.value), { prefix: '' })}</div>`;
          },
          x: -20,
          style: { fontSize: '13px', transform: 'translateX(10px)' },
        },
        gridLineDashStyle: 'LongDash',
        gridLineWidth: 1,
        plotLines: [{ value: 0, width: 1, color: '#e6e6e6' }],
      },
      plotOptions: {
        column: {
          stacking: 'normal',
        },
      },
      series: seriesData.map((series) => ({
        type: 'column',
        name: series.name,
        color: series.color,
        pointWidth,
        data: series.data.map((point) => ({
          y: point.value,
          ...point,
        })),
        ...(visibleDataLabels && {
          dataLabels: {
            enabled: true,
            formatter(this: Highcharts.PointLabelObject): string {
              return `${this.y}`;
            },
            style: { fontWeight: 'normal', fontSize: '14px' },
            overflow: 'allow',
            crop: false,
          },
        }),
      })),
      responsive: {
        rules: [
          {
            condition: { maxWidth: config.breakpoints.sm },
            chartOptions: {
              yAxis: [
                {
                  labels: {
                    style: { transform: 'translateX(-10px)' },
                    x: -1,
                  },
                },
              ],
            },
          },
        ],
      },
    });

    chartRef.current = chartInstance;
    onChartReady?.(chartInstance);
  }, [
    seriesData,
    id,
    rotation,
    pointWidth,
    visibleDataLabels,
    yAxisLabelVisible,
    isPercentageValue,
    loading,
  ]);

  return (
    <div>
      <ChartContainer
        className={className}
        noData={!seriesData?.length}
        loading={loading ?? false}
        id={id}
        height={height}
        mobileHeight={mobileHeight}
      />
      <ComingSoon
        statusOpen={statusComingSoonModal}
        handleClose={toggleModalComingSoon}
        modalMode
      />
    </div>
  );
};

export default ColumnStackedChart;

