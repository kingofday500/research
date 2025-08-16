import { stockChart } from 'highcharts/highstock';
import { useEffect } from 'react';
import ChartContainer from '../ChartContainer';

const MiniAreaChart = ({
  id,
  data,
  comparisonCriteriaValue,
}: {
  id: string;
  data: string[];
  comparisonCriteriaValue: number;
}) => {
  useEffect(() => {
    if (!data) return;
    const convertedData: [string, number][] = data.map((entry) => {
      const [time, priceStr] = entry.split('|');
      const price = parseInt(priceStr, 10);
      return [time, price];
    });
    let firstItem = convertedData.find((x) => x[1] !== null);
    let seriesData =
      convertedData.map((x) => {
        let valueChange = firstItem && x[1] ? x[1] - (firstItem[1] ?? 0) : 0;
        return {
          value: x[1] ? x[1] - (comparisonCriteriaValue ?? 0) : x[1],
          date: x[0],
          percentageChange: firstItem?.[1]
            ? (100 * valueChange) / (firstItem[1] ?? 0)
            : 0,
        };
      }) ?? [];

    let crosshair: Highcharts.SVGElement;
    stockChart({
      chart: {
        height: 30,
        width: 94,
        backgroundColor: 'transparent',
        // backgroundColor:'var(--bg)',
        renderTo: `today-history-chart-${id}`,
        style: {
          fontFamily: 'inherit',
        },
        spacing: [0, 0, 0, 0],
        margin: [0, 0, 0, 0],
        animation: false,
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
      },
      plotOptions: {
        series: {
          // marker: {
          //     fillColor: data.lastPriceChangePercent! > 0 ? "var(--green)" : "var(--red)"
          // },
          animation: false,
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
                    ['L', left + x, top + height / 2],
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
          marker: {
            radius: 2,
          },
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
        enabled: false,
        // useHTML: true,
        // shadow: false,
        // borderWidth: 0,
        // backgroundColor: "transparent",
        // formatter: function () {
        //   const dt: any = this.points?.[0];
        //   if (!dt) return "";
        //   let dataItem = seriesData.find((x) => x.date === this.x);
        //   let date = new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit" }).format(dt.x); // Highcharts.dateFormat("%H:%M", parseFloat(data.x?.toString() ?? "0"))
        //   return createTooltip(
        //     [
        //       { value: data && dt.y !== null ? thousondSeparator(dt.y , { decimalLength: 0 }) : "-" },
        //       { value: data && dt.y !== null ? thousondSeparator(dataItem?.percentageChange, { suffix: "%" }) : "-" },
        //     ],
        //     theme,
        //     date
        //   );
        // },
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
        lineWidth: 1,
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        labels: {
          enabled: false,
        },
      },
      yAxis: {
        labels: {
          enabled: false,
        },
        gridLineWidth: 0,
        plotLines: [
          {
            color: 'var(--border)',
            width: 1,
            value: 0,
            dashStyle: 'LongDash',
          },
        ],
      },
      series: [
        {
          type: 'areaspline',
          name: '',
          color: 'var(--green)',
          negativeColor: 'var(--red)',
          threshold: 0,
          fillColor: {
            linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [
              [0, 'rgba(0, 169, 127, 0.1)'],
              [1, 'rgba(2, 195, 164, 0)'],
            ],
          },
          negativeFillColor: {
            linearGradient: { x1: 0, y1: 1, x2: 0, y2: 0 },
            stops: [
              [0, 'rgba(247, 82, 95, 0.1)'],
              [1, 'rgba(247, 82, 95, 0)'],
            ],
          },
          data: seriesData.map((x) => {
            const [h, m] = x.date.split(':');
            const cdt = new Date();
            return [
              new Date(
                cdt.getFullYear(),
                cdt.getMonth(),
                cdt.getHours(),
                parseInt(h),
                parseInt(m),
                0
              ).getTime(),
              x.value,
            ];
          }),
        },
      ],
    });
  }, []);
  return (
    <ChartContainer
      height={30}
      width={100}
      id={`today-history-chart-${id}`}
      loading={false}
      noData={!data?.length}
      empty={{
        type: 2,
        size: 30,
        noText: true,
      }}
    />
  );
};

export default MiniAreaChart;
