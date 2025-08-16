import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { dateFormat, StockChart, stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { IHistoryEntry } from 'modules/Stock/Details/Models';
import { useContext, useEffect, useRef } from 'react';
import ReactDOMServer from 'react-dom/server';
import { useTranslation } from 'react-i18next';

const ShareHoldersHistoryChart = ({
  data,
}: {
  data: IHistoryEntry[] | undefined;
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  useEffect(() => {
    if (!data) return;
    // let minDateTime = new Date();
    // minDateTime.setFullYear(minDateTime.getFullYear() - 1);
    let crosshair: Highcharts.SVGElement;
    // const minDate = data[0]?.date;
    // const maxDate = data[data.length - 1]?.date;
    const chart = stockChart({
      chart: {
        renderTo: 'shareholders-history-chart',
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        //height: 330,
        spacingBottom: 0,
        marginLeft: 65,
        spacingLeft: 0,
      },
      plotOptions: {
        series: {
          marker: {
            fillColor: 'var(--purple)',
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

                crosshair = r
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
              },
              mouseOut: function () {
                crosshair.destroy();
              },
            },
          },
        },
        areaspline: {
          fillColor: {
            linearGradient: {
              x1: 0,
              y1: 0,
              x2: 0,
              y2: 1,
            },
            stops: [
              [0, '#f4f9fb'],
              [1, 'var(--bg)'],
            ],
          },
          marker: {
            radius: 2,
          },
          lineColor: 'var(--purple)',
          lineWidth: 2,
          states: {
            hover: {
              lineWidth: 1,
            },
          },
          threshold: null,
        },
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          const data: any = this.points?.[0];
          if (!data) return '';
          let date = dateFormat(
            '%Y/%m/%d',
            parseFloat(data.x?.toString() ?? '0')
          );
          return chartTooltipWrapper(
            `<div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;font-size:.8125rem">
               <span style="display:inline-flex;gap:0.25rem;"> <span>${ReactDOMServer.renderToString(
              <ManageNumber
                type='bigNum'
                value={data?.y}
               
              />
            )}</span><span style="color:var(--purple)"> : ${t(
              `sharesCount`
            )} </span></span>
              </div>
          <span style="font-size:.8125rem" class="date">${date}</span>`,
            theme
          );
        },
      },

      title: {
        text: t('historyofShareCounts'),
        align: 'right',
        style: {
          fontWeight: '700',
          fontSize: '14',
        },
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
        crosshair: chartCrosshair(theme),
        lineWidth: 1, // STEP TWO
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        // min:
        //   filter.range === ChartRangeType.All
        //     ? minDate
        //     : filter.dates[0]?.getTime(),
        // max:
        //   filter.range === ChartRangeType.All
        //     ? maxDate
        //     : filter.dates[1]?.getTime(),
        labels: {
          style: {
            fontSize: '13px',
          },
        },
        events: {
          afterSetExtremes: function (x) {
            setFilter((s) => {
              if (s.updating)
                return {
                  ...s,
                  updating: false,
                };
              let min = s.dates[0]?.getTime();
              let max = s.dates[1]?.getTime();
              if (
                (min && Math.abs(min - x.min) > 3600000) ||
                (max && Math.abs(max - x.max) > 3600000)
              )
                return {
                  range: null,
                  dates: [
                    x.min ? new Date(x.min) : null,
                    x.max ? new Date(x.max) : null,
                  ],
                  updating: false,
                  updateCharts: false,
                };
              else
                return {
                  ...s,
                  updating: false,
                  updateCharts: false,
                };
            });
          },
        },
      },
      yAxis: [
        {
          // offset:200,
          gridLineWidth: 0,
          lineWidth: 0,
          crosshair: chartCrosshair(theme),
          showLastLabel: true,
          showFirstLabel: true,
          endOnTick: true,
          labels: {
            formatter() {
              return this.value !== null
                ? formatNumber(this.value as number, { prefix: '' })
                : this.value;
            },
            style: {
              fontSize: '13px',
            },
          },
          lineColor: '#F3F5F9',
          opposite: false,
        },
      ],
      series: [
        {
          type: 'areaspline',
          name: t('historyofShareCounts'),
          data: data.map((x) => [new Date(x.date).getTime(), x.count]),
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.md,
            },
            chartOptions: {
              chart: {
                marginTop: 100,
              },
              //     tooltip: {
              //       outside: false,
              //       formatter: function () {
              //         const data: any = this.points?.[0];

              //         if (!data) return '';
              //         let date = dateFormat(
              //           '%Y/%m/%d',
              //           parseFloat(data.x?.toString() ?? '0')
              //         );
              //         return chartTooltipWrapper(
              //           `<div style="font-size:.8125rem"><span style="color:var(--purple);">:${t(
              //             'historyofShareCounts'
              //           )}</span> <div>${thousondSeparator(data?.y)}</div></div>
              // <span style="font-size:.8125rem" class="date">${date}</span>`,
              //           theme
              //         );
              //       },
              //     },
              yAxis: {
                labels: {
                  enabled: true,
                },
              },
            },
          },
        ],
      },
    });

    chartRef.current = chart;
  }, [data]);
  return (
    <ChartContainer
      id="shareholders-history-chart"
      height={detectingIsMobile() ? 300 : 200}
      // width={600}
      loading={false}
      noData={!data?.length}
    />
  );
};
export default ShareHoldersHistoryChart;
