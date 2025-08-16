import config from 'config';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { SeriesOptionsType, stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CombinedProgressesWithLabels, {
  IProgressItemWithLabel,
} from 'modules/Shared/Components/CombinedProgressesWithLabels';
import { useEffect } from 'react';

const HistoryCalLineChartWithProgressBar = ({
  itemsProgress,
  series,
  id,
  loading,
}: {
  itemsProgress: IProgressItemWithLabel[] | undefined;
  series: SeriesOptionsType[] | undefined;
  id: string;
  loading: boolean;
}) => {
  useEffect(() => {
    if (!series) return;
    stockChart({
      chart: {
        style: {
          fontFamily: 'inherit',
        },
        spacingBottom: 20,
        spacingLeft: 20,
        height: 331,
        renderTo: `line-chart-${id}`,
        backgroundColor: 'var(--bg)',
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        padding: 0,
        borderRadius: 10,
        // borderWidth: 0,
        // shared:true,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          let tooltipArray: string[] = [];
          const date = new Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(new Date(this.x as number));
          if (this.points && this.points.length > 0) {
            const data = this.points.map((point) => {
              return {
                value: point.y,
                color: point.color,
                name: point.series.name,
              };
            });
            data.forEach((point) => {
              tooltipArray.push(
                chartTooltipWrapper(
                  `${point.value}`,
                  undefined,
                  undefined,
                  `font-weight: 700; color: ${point.color};padding:8px 12px`
                )
              );
            });
          }
          return [
            `${chartTooltipWrapper(date, undefined, undefined, 'font-weight: 700;')}`,
            ...tooltipArray,
          ];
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
        enabled: true,
        align: 'right',
        verticalAlign: 'top',
        useHTML: true,
        symbolHeight: 0,
        symbolWidth: 0,

        // itemDistance: 0,
        rtl: false,
        labelFormatter: function () {
          return `<span style='color:${this.color}; margin-right: 5px;'>${this.name}</span><span style='display:inline-block; width: 6px; height: 6px; background-color:${this.color};'></span>`;
        },
      },

      xAxis: {
        type: 'datetime',
        crosshair: false,
        lineWidth: 1,
        tickWidth: 0,
        labels: {
          style: {
            fontSize: '13px',
          },
        },
      },
      time: {
        useUTC: false,
      },
      yAxis: [
        {
          gridLineWidth: 0,
          lineWidth: 0,
          lineColor: 'var(--border)',
          opposite: false,
          showLastLabel: true,
          labels: {
            align: 'center',
            style: {
              fontSize: '13px',
            },
          },
        },
      ],
      series: series,
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.xl,
            },
          },
          // {
          //   chartOptions: {
          //     legend: {
          //       align: 'right',
          //     },
          //     // chart: {},
          //   },
          // },
        ],
      },
    });
  }, [loading]);
  return (
    <>
      <ChartContainer
        loading={loading}
        id={`line-chart-${id}`}
        height={316}
        noData={!series}
      />
      <CombinedProgressesWithLabels items={itemsProgress ?? []} spaceBetweenLabels/>
    </>
  );
};
export default HistoryCalLineChartWithProgressBar;
