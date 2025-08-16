import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import createLegend from 'helpers/utils/createLegend';
import { formatNumber } from 'helpers/utils/string';
import {
    SeriesAreasplineOptions,
    StockChart,
    stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import { useContext, useEffect, useRef } from 'react';
interface IReusableAreaSplineChartProps {
  chartId: string;
  series: SeriesAreasplineOptions[];
  tooltipFormatter?: (
    tolltipCtx: Highcharts.TooltipFormatterContextObject
  ) => string;
  colors: [string, string, string];
  loading: boolean;
  height?: string | number;
  min?: number;
  max?: number;
  afterSetExtremes?: (x: any) => void;
  onChartReady?: (chart: StockChart) => void;
}

const ReusableAreaSplineChart = ({
  chartId,
  series,
  tooltipFormatter,
  colors,
  loading,
  height = 400,
  min,
  max,
  afterSetExtremes,
  onChartReady,
}: IReusableAreaSplineChartProps) => {
  const chartRef = useRef<StockChart | null>(null);
  const { theme } = useContext(sharedContext);

  const noData = !loading && series.every((s) => !s.data?.length);

  const setChart = () => {
    if (loading || noData) {
      console.log(
        `Chart not initialized: loading=${loading}, noData=${noData}`
      );
      return;
    }

    console.log(`Initializing chart for ${chartId}`);
    const chart = stockChart({
      chart: {
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        marginLeft: 65,
        spacingLeft: 0,
        spacingBottom: 4,
      },
      plotOptions: {
        series: {
          marker: {
            fillColor: colors[0],
          },
          point: {
            events: {
              mouseOver: function () {
                const chart = this.series.chart;
                const r = chart.renderer;
                const left = chart.plotLeft;
                const top = chart.plotTop;
                const width = chart.plotWidth;
                const height = chart.plotHeight;
                const x = this.plotX ?? 0;
                const y = this.plotY ?? 0;

                (this as any).crosshair = r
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
                if ((this as any).crosshair) {
                  (this as any).crosshair.destroy();
                }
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
              [0, colors[1]],
              [1, colors[2]],
            ],
          },
          lineColor: colors[0],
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
        outside: true,
        backgroundColor: 'transparent',
        formatter: function () {
          if (tooltipFormatter) {
            return tooltipFormatter(this!);
          }
          return '';
        },
      },
      credits: {
        enabled: false,
      },
      navigator: {
        enabled: true,
        maskFill: 'rgba(37, 150, 190,0.3)',
        series: {
          type: 'areaspline',
          fillColor: {
            linearGradient: {
              x1: 0,
              y1: 0,
              x2: 0,
              y2: 1,
            },
            stops: [
              [0, colors[1]],
              [1, colors[2]],
            ],
          },
          lineColor: colors[0],
          lineWidth: 1,
        },
        xAxis: {
          labels: {
            enabled: true,
          },
        },
      },
      rangeSelector: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      legend: {
        enabled: true,
        align: 'left',
        verticalAlign: 'top',
        y: -20,
        x: 20,
        rtl: true,
        useHTML: true,
        symbolWidth: 0,
        symbolHeight: 0,
        symbolRadius: 0,
        squareSymbol: false,
        itemMarginBottom: 30,
        labelFormatter: function () {
          return createLegend(this.name, colors[0], 'square');
        },
      },
      xAxis: {
        type: 'datetime',
        crosshair: chartCrosshair(theme),
        lineWidth: 1,
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        min,
        max,
        labels: {
          style: {
            fontSize: '13px',
          },
        },
        events: {
          afterSetExtremes,
        },
      },
      yAxis: [
        {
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
      series,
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
              yAxis: {
                labels: {
                  enabled: true,
                },
              },
              legend: {
                align: 'right',
                alignColumns: false,
                y: -10,
                itemMarginBottom: 5,
              },
            },
          },
        ],
      },
    });

    onChartReady?.(chart);
    chartRef.current = chart;
  };

  useEffect(() => {
    if (loading || noData) return;
    setChart();
  }, [series, loading]);

  useEffect(() => {
    if (
      chartRef.current &&
      (min !== chartRef.current.xAxis[0].min ||
        max !== chartRef.current.xAxis[0].max)
    ) {
      chartRef.current.xAxis[0].setExtremes(min, max);
    }
  }, [min, max]);

  return (
    <ChartContainer
      id={chartId}
      height={height}
      loading={loading}
      noData={noData}
    />
  );
};

export default ReusableAreaSplineChart;
