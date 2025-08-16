import { formatNumber } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import GrayBox from '../GrayBox';
import ManageNumber from '../ManageNumber';

export type ISeriesDataEntry = {
  value: number | null;
  date: number;
};

const LineChartWithMinMaxPlotlines = ({
  seriesData,
  isin,
  label,
}: {
  seriesData: ISeriesDataEntry[];
  isin: string | undefined;
  label: string;
}) => {
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  useEffect(() => {
    if (!seriesData) return;
    let chartSeriesData =
      seriesData.map((x) => {
        return {
          value: x.value,
          date: x.date,
        };
      }) ?? [];
    const min = Math.min(
      ...chartSeriesData
        .filter((x) => x.value !== null)
        .map((item) => item.value!)
    );
    const max = Math.max(
      ...chartSeriesData
        .filter((x) => x.value !== null)
        .map((item) => item.value!)
    );
    let crosshairX: Highcharts.SVGElement;
    let crosshairY: Highcharts.SVGElement;
    stockChart('cash-flow-chart', {
      chart: {
        style: {
          fontFamily: 'inherit',
        },
        // height:186,
        backgroundColor: 'var(--bg)',
        marginTop: 25,
        marginLeft: 63,
        spacingBottom: 10,
        spacingTop: 11,
        spacingLeft: 0,
        // spacingRight: 40,
      },
      plotOptions: {
        series: {
          marker: {
            fillColor: 'var(--blue)',
          },
          point: {
            events: {
              mouseOver: function () {
                var chart = this.series.chart,
                  r = chart.renderer,
                  left = chart.plotLeft,
                  top = chart.plotTop,
                  width = chart.plotWidth,
                  height = chart.plotHeight,
                  x = this.plotX ?? 0,
                  y = this.plotY ?? 0;

                crosshairX = r
                  .path([
                    ['M', left + x, y + 10],
                    ['L', left + x, top + height],
                  ])
                  .attr({
                    'stroke-width': 1,
                    stroke: 'var(--border)',
                    dashstyle: 'LongDash',
                  })
                  .add();

                crosshairY = r
                  .path([
                    ['M', left, top + y],
                    ['L', left + width, top + y],
                  ])
                  .attr({
                    'stroke-width': 1,
                    stroke: 'var(--border)',
                    dashstyle: 'LongDash',
                  })
                  .add();
              },
              mouseOut: function () {
                crosshairX.destroy();
                crosshairY.destroy();
              },
            },
          },
        },
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          let date = Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(new Date(this.key!));
          const data = this.points?.map((x) => {
            return {
              value: `<div style='display:flex;gap:.1875rem'>${formatNumber(
                x.y!,
                { prefix: '' }
              )}</div>`,
              color: x.color?.toString(),
              dir: 'ltr' as 'rtl' | 'ltr',
            };
          });
          if (!data) return '';
          return createTooltip(data, theme, date);
        },
      },
      title: {
        text: '',
      },
      credits: {
        enabled: false,
      },
      navigator: {
        enabled: false,
      },
      rangeSelector: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      legend: {
        enabled: false,
      },
      xAxis: {
        type: 'datetime',
        crosshair: false,
        startOnTick: true,
        lineWidth: 0,
        tickWidth: 0,
        showLastLabel: true,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        tickPositioner: function () {
          return [
            Math.min(...chartSeriesData.map((item) => item.date)),
            Math.max(...chartSeriesData.map((item) => item.date)),
          ];
        },
        labels: {
          align: 'left',
          style: {
            fontSize: '13px',
          },
          formatter() {
            return new Intl.DateTimeFormat('fa-IR', {
              hour: '2-digit',
              minute: '2-digit',
            }).format(new Date(this.pos));
          },
        },
      },
      yAxis: {
        tickPositions: [min, max],
        plotLines: [
          min == 0 || max == 0
            ? {}
            : {
              value: 0,
              color: 'var(--border)',
              width: 1,
              label: {
                text: '0',
                textAlign: 'right',
                x: -5,
                y: 2,
              },
              // zIndex: 4, // To ensure the plot line is above the grid lines
            },
        ],
        showLastLabel: true,
        labels: {

          formatter() {
            const value = this.value as number;
            return formatNumber(value, { prefix: '' });
          },
          style: {
            fontSize: '12px',
          },
        },
        opposite: false,
      },
      series: [
        {
          type: 'spline',
          name: '',
          lineWidth: 2,
          data: chartSeriesData.map((x) => [x.date, x.value]),
          color: 'var(--blue)',
        },
      ],
    });
  }, [isin]);
  return (
    <div id="cash-flow-chart-container">
      <ChartContainer
        loading={false}
        className="cash-flow-chart-fund"
        id="cash-flow-chart"
        height={175}
        noData={!seriesData?.length}
      />
      <GrayBox>
        <span data-testid="red-green-text-span">{t(label)}</span>
        {/* <RedGreenText value={seriesData?.[seriesData?.length - 1]?.value ?? 0}> */}
        <ManageNumber type='bigNum' option={{ prefix: t("baseCurrency") }} redGreenColor value={seriesData?.[seriesData?.length - 1]?.value} />
        {/* </RedGreenText> */}
      </GrayBox>
    </div>
  );
};

export default LineChartWithMinMaxPlotlines;
