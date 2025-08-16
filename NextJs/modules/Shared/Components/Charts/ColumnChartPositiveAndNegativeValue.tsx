import config from 'config';
import {
  convertToPageUrl,
  formatNumber,
  thousondSeparator,
} from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, chart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import { TColumnChartProps } from 'modules/Shared/Models/Chart';
import { useContext, useEffect, useRef, useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import ComingSoon from '../ComingSoon';
import CustomLink from '../CustomLink';

const MARGIN_FIRST_AND_LAST_FOR_TOOLTIP = 30;
const THRESHOLD_HEIGHT_TOOLTIP = 60;
const ColumnChartPositiveAndNegativeValue = ({
  id,
  className = '',
  data = [],
  loading,
  height = 400,
  mobileHeight = 335,
  color,
  rotation = -45,
  customTooltip,
  onChartReady,
  pointWidth = 10,
  visibleDataLabels = false,
  yAxisLabelVisible = true,
  isPercentageValue,
}: TColumnChartProps) => {
  const sharedCtx = useContext(sharedContext);
  const values = data?.map((item: any) => item.y);
  const chartRef = useRef<StockChart | null>(null);
  const [statusComingSoonModal, setOpenComingSoonModal] = useState(false);
  const toggleModalComingSoon = () => {
    setOpenComingSoonModal((prev) => !prev);
  };

  useEffect(() => {
    if (!data) return;
    const chartInstance = chart({
      chart: {
        renderTo: id,
        backgroundColor: 'var(--bg)',
        type: 'column',
        spacingBottom: -13,
        events: {
          render: function () {
            const labels = this.xAxis[0]?.ticks;
            Object.keys(labels).forEach((tick) => {
              const label: any = labels[tick].label;
              const currentCategory = label?.textStr;
              const currentDataItem = data.find((item) =>
                currentCategory?.includes(item.label)
              );
              if (label?.element && currentDataItem?.isComingSoon) {
                label?.element.addEventListener('click', toggleModalComingSoon);
              }
            });
          },
        },
        style: {
          fontFamily: 'inherit',
        },
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
      },
      title: {
        text: '',
      },
      credits: {
        enabled: false,
      },
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        outside: false,
        positioner(labelWidth, labelHeight, point: any) {
          let tooltipX;
          let tooltipY;
          let hoverPoint = this.chart.hoverPoint as any;
          if (hoverPoint?.index == 0) {
            tooltipX =
              this.chart.plotLeft +
              point.plotX -
              labelWidth / 3 +
              MARGIN_FIRST_AND_LAST_FOR_TOOLTIP;
          } else if (
            hoverPoint?.index ==
            ((this.chart as any)?.pointCount ?? data.length) - 1
          ) {
            tooltipX =
              this.chart.plotLeft +
              point.plotX -
              labelWidth / 3 -
              MARGIN_FIRST_AND_LAST_FOR_TOOLTIP;
          } else {
            tooltipX = this.chart.plotLeft + point.plotX - labelWidth / 3;
          }
          // tooltipY = this.chart.plotTop;
          const calculateTollTooltipPositionY =
            this.chart.plotHeight / 2 -
            (this.chart.plotHeight / 2 -
              point.plotY +
              (hoverPoint?.fundType
                ? THRESHOLD_HEIGHT_TOOLTIP + 15
                : THRESHOLD_HEIGHT_TOOLTIP));
          tooltipY = point.negative
            ? calculateTollTooltipPositionY - point.h
            : calculateTollTooltipPositionY < 0
              ? this.chart.plotTop
              : calculateTollTooltipPositionY;
          return {
            x: tooltipX,
            y: tooltipY,
          };
        },
        formatter() {
          const point = this.points?.[0].point as any;
          if (!point || point.y === null) return '';
          const html = chartTooltipWrapper(
            customTooltip
              ? customTooltip(
                { ...point, label: point.category },
                this.y
              )
              : `
                <div style="font-size:.8125rem;text-align:center">
                  <div style="width:100%;margin-bottom:10px">${point.category}</div>
                  <div style="color:${Number(this.y) > 0 ? 'green' : 'red'};font-size:.8125rem;margin-bottom:10px">
                    ${this.y ? (this.y > 0 ? '+' : '') : ''}${formatNumber(this.y ?? 0, { prefix: isPercentageValue ? '%' : '' })}
                  </div>
                  ${point?.subLabel ? `<div style="color:var(--purple)">${point?.subLabel}</div>` : ''}
                </div>`,
            sharedCtx.theme
          );
          return html;
        },
      },
      xAxis: {
        categories: data.map((item) => item.label),
        crosshair: true,
        lineColor: 'var(--border)',
        labels: {
          rotation: rotation,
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
            const serieData = this.chart.userOptions.series[0].data;
            const currentDataItem = serieData.find(
              (item: any) => item.label === currentCategory
            );
            if (!currentDataItem) return this.value.toString();
            const Element = currentDataItem.isComingSoon ? 'span' : CustomLink;
            const label = (
              <Element
                style={{
                  textDecoration: 'none',
                  color: 'var(--blue)',
                  borderRadius: '8px',
                  fontSize: '.8125rem',
                  padding: '4px 10px',
                  backgroundColor: currentDataItem.isCombined
                    ? 'var(--hover)'
                    : 'unset',
                }}
                target={'_self'}
                href={convertToPageUrl(currentDataItem.pageUrl)}
              >
                {this.value}
              </Element>
            );
            return ReactDOMServer.renderToString(label);
          },
        },
      },
      legend: {
        enabled: false,
      },
      yAxis: {
        title: {
          text: '',
        },

        min: -Math.max(...values.map((num) => Math.abs(num))),
        max: Math.max(...values.map((num) => Math.abs(num))),
        labels: {
          formatter() {
            return isPercentageValue
              ? `<div style=font-size:.8125rem>${this.value}%</div>`
              : `<div style=font-size:.8125rem>${formatNumber(Number(this.value), { prefix: '' })}</div>`;
          },
          enabled: yAxisLabelVisible,
          x: -20,
          style: {
            fontSize: '13px',
            transform: 'translateX(10px)',
          },
        },

        gridLineDashStyle: 'LongDash',
        gridLineWidth: 1,

        plotLines: [
          {
            value: 0,
            width: 1,
            color: '#e6e6e6',
            // dashStyle: "",
          },
        ],
      },
      series: [
        {
          type: 'column',
          color: color ?? 'var(--green)',
          negativeColor: color ?? 'var(--red)',
          dataSorting: {
            enabled: true,
            sortKey: 'y',
          },
          pointWidth: pointWidth,
          ...(visibleDataLabels
            ? {
              dataLabels: {
                enabled: true,
                formatter(this: Highcharts.PointLabelObject): string {
                  return `<span style=font-size:.6875rem>X</span>${thousondSeparator(this.y, { decimalLength: 0 })}`;
                },
                style: {
                  fontWeight: 'normal',
                  fontSize: '14px',
                },
                overflow: 'allow',
                crop: false,
              },
            }
            : {}),
          data: data,
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.sm,
            },
            chartOptions: {
              yAxis: [
                {
                  labels: {
                    style: {
                      transform: 'translateX(-10px)',
                    },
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
    mobileHeight,
    rotation,
    color,
    pointWidth,
    visibleDataLabels,
    yAxisLabelVisible,
    isPercentageValue,
    loading
  ]);

  return (
    <div>
      <ChartContainer
        className={className}
        noData={!data?.length}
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

export default ColumnChartPositiveAndNegativeValue;
