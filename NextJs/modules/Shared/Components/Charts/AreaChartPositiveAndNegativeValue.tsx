import { conditionalColor } from 'helpers/utils/color';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { AlignValue, SeriesOptionsType, stockChart } from 'highcharts/highstock';

import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import { useContext, useEffect } from 'react';

type ChartDataItem = {
  date: number;
  y: number;
  value?: number;
};

type TProps = {
  chartData: ChartDataItem[];
  id: string;
  xAxisLabelFormat?: 'HH:MM' | 'MM:DD';
  showOnlyFirstAndLastXLabel?: boolean;
  loading?:boolean;
};

const AreaChartPositiveAndNegativeValue = ({
  chartData,
  id,
  xAxisLabelFormat = 'HH:MM',
  showOnlyFirstAndLastXLabel = true,
  loading,
}: TProps) => {
  const { theme } = useContext(sharedContext);
  useEffect(() => {
    if (!chartData) return;
    const min = Math.min(...chartData.map((item) => item.y));
    const max = Math.max(...chartData.map((item) => item.y));
    const chartSeries = [
      {
        type: 'areaspline',
        name: '',
        color: 'var(--green)',
        negativeColor: 'var(--red)',
        zIndex: 9999,
        // threshold: 0,
        // yAxis: 0,
        turboThreshold: 1_000_000,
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
        data: chartData?.map((x) => ({
          x: x.date,
          y: x.y,
          value: x.value,
        })),
      },
    ] as SeriesOptionsType[];
    stockChart({
      chart: {
        renderTo: id,
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        spacingLeft: 50,
        // spacingRight: 35,
        spacingTop: 5,
        marginTop: 10,
        // spacingTop: 15,
        spacingBottom: 0,
        // zooming: {
        //   mouseWheel: {
        //     enabled: false,
        //   },
        // },
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          if (!chartData) return '';
          const dt: any = this.points?.[0];
          if (!dt) return '';
          let date = '';
          let percentChange = dt.point.y;
          let tooltipValue = dt.point.value;
          date =
            xAxisLabelFormat === 'MM:DD'
              ? new Intl.DateTimeFormat('fa-IR', {
                  month: '2-digit',
                  day: '2-digit',
                }).format(new Date(this.key!))
              : new Intl.DateTimeFormat('fa-IR', {
                  hour: '2-digit',
                  minute: '2-digit',
                }).format(new Date(this.key!));
          const changeRow = `<span style="font-size:.8125rem;display:flex;flex-flow:column;justify-content:space-between;">
                    <span style="color:${conditionalColor(
                      percentChange,
                      theme
                    )};">${thousondSeparator(percentChange, {
                      suffix: '%',
                    })}</span>
                    </span>`;
          return createTooltip(
            [
              tooltipValue
                ? {
                    value: thousondSeparator(tooltipValue, {
                      decimalLength: 0,
                    }),
                  }
                : '',
              '',
              changeRow,
            ],
            theme,
            date,
            '',
            '11px',
            '1'
          );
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
        tickPositioner: showOnlyFirstAndLastXLabel
          ? function () {
              return [
                Math.min(...chartData.map((item) => item.date)),
                Math.max(...chartData.map((item) => item.date)),
              ];
            }
          : undefined,
        labels: {
          align: 'center',
          style: {
            fontSize: '13px',
          },
          formatter() {
            return xAxisLabelFormat === 'MM:DD'
              ? new Intl.DateTimeFormat('fa-IR', {
                  month: '2-digit',
                  day: '2-digit',
                }).format(new Date(this.pos))
              : new Intl.DateTimeFormat('fa-IR', {
                  hour: '2-digit',
                  minute: '2-digit',
                }).format(new Date(this.pos));
          },
        },
      },
      yAxis: {
        // showLastLabel: true,
        // tickPositions: [min, max],
        min: min,
        max: max,
        gridLineWidth: 0,
        plotLines: [
          {
            value: min,
            color: 'var(--border)',
            width: 1,
            // zIndex: 99,
            label: {
              text:
                min > 100
                  ? `${min > 0 ? '+' : ''}${thousondSeparator(min, { decimalLength: 0 })}%`
                  : `${min > 0 ? '+' : ''}${thousondSeparator(min)}%`,
              textAlign: 'right',
              x: -5,
              y: 2,
            },
          },
          ...(min < 0 && max > 0
            ? [
                {
                  value: 0,
                  color: 'var(--border)',
                  width: 1,
                  label: {
                    text: '0',
                    textAlign: 'right' as AlignValue,
                    x: 0,
                    y: 2,
                  },
                },
              ]
            : []),
          {
            value: max,
            color: 'var(--border)',
            width: 1,
            // zIndex: 99,
            label: {
              text:
                max > 100
                  ? `${max > 0 ? '+' : ''}${thousondSeparator(max, { decimalLength: 0 })}%`
                  : `${max > 0 ? '+' : ''}${thousondSeparator(max)}%`,
              textAlign: 'right',
              x: -5,
              y: 5,
            },
          },
        ],
        // gridZIndex: -1100,
        labels: {
          enabled: false,

          // formatter() {
          //   return '';
          //   const value = this.value as number;
          //   return value > 100
          //     ? '+100%'
          //     : `${value > 0 ? '+' : ''}${thousondSeparator(value)}%`;
          // },
          // style: {
          //   fontSize: '13px',
          // },
        },
        opposite: false,
      },

      series: chartSeries,
    });
  }, [loading]);
  return (
    <ChartContainer
      id={id}
      loading={loading ?? false}
      height={190}
      noData={!chartData || !chartData.length}
    />
  );
};

export default AreaChartPositiveAndNegativeValue;
