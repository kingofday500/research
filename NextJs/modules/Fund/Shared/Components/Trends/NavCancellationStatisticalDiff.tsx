import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { conditionalColor } from 'helpers/utils/color';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { StockChart, dateFormat, stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/shared/trend.charts.module.scss';
import { useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useNavCancellationStatisticalDiff from '../../Hooks/useNavCancellationStatisticalDiff';
const NavCancellationStatisticalDiff = ({
  tabKey,
  nationalCode,
}: {
  tabKey: string;
  nationalCode: string;
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  // const ctx = useContext(Context);
  const avg = useRef<number>(0);
  const [loading, data] = useNavCancellationStatisticalDiff(nationalCode);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const calcAvg = useCallback(
    (minDateTime?: number, maxDateTime?: number) => {
      if (!data) return 0;
      let filteredData = data.filter(
        (x) =>
          (minDateTime ? x.date >= minDateTime : true) &&
          (maxDateTime ? x.date <= maxDateTime : true)
      );
      let sum = filteredData.reduce((acc, x) => (x.value ?? 0) + acc, 0);
      return sum / filteredData.length;
    },
    [data]
  );
  useEffect(() => {
    if (loading || !data) return;
    avg.current = calcAvg(
      filter.dates[0]?.getTime(),
      filter.dates[1]?.getTime()
    );
    const minDate = data[0]?.date;
    const maxDate = data[data.length - 1]?.date;
    const chart = stockChart({
      chart: {
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        //height: 290,
        // marginTop: 30,
        plotShadow: false,
        spacingLeft: 5,
        spacingRight: 5,
        spacingBottom: 4,
        spacingTop: 10,
        style: {
          fontFamily: 'inherit',
        },
        // zooming: {
        //   mouseWheel: {
        //     enabled: false
        //   }
        // }
      },
      navigator: {
        enabled: true,
        maskFill: 'rgba(37, 150, 190,0.3)',
        series: [
          {
            type: 'column',
            stacking: 'normal',
            opacity: 0.4,
            dataGrouping: {
              enabled: false,
            },
            dataLabels: {
              enabled: false,
            },
            color: 'var(--green)',
            data: data
              .filter((x) => x.value !== null && x.value > 0)
              .map((x) => [x.date, x.value]),
          },
          {
            type: 'column',
            stacking: 'normal',
            opacity: 0.4,
            dataGrouping: {
              enabled: false,
            },
            dataLabels: {
              enabled: false,
            },

            color: 'var(--red)',
            data: data
              .filter((x) => x.value !== null && x.value <= 0)
              .map((x) => [x.date, x.value]),
          },
        ],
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
      title: {
        text: '',
      },
      credits: {
        enabled: false,
      },
      legend: {
        enabled: false,
      },
      xAxis: {
        crosshair: chartCrosshair(theme),
        min:
          filter.range === ChartRangeType.All
            ? minDate
            : filter.dates[0]?.getTime(),
        max:
          filter.range === ChartRangeType.All
            ? maxDate
            : filter.dates[1]?.getTime(),
        tickColor: 'var(--border)',
        lineColor: 'var(--border)',
        labels: {
          style: {
            fontSize: '13px',
          },
        },
        events: {
          afterSetExtremes: function (x) {
            avg.current = calcAvg(x.min, x.max);

            this.chart.yAxis[0].removePlotLine('avg-line');

            this.chart.yAxis[0].addPlotLine({
              id: 'avg-line',
              value: avg.current,
              dashStyle: 'Solid',
              color: 'var(--text)',
              width: 1,
            });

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
                  updateCharts: false,
                  updating: false,
                  range: null,
                  dates: [
                    x.min ? new Date(x.min) : null,
                    x.max ? new Date(x.max) : null,
                  ],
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
      yAxis: {
        crosshair: chartCrosshair(theme),
        labels: {
          allowOverlap: false,
          formatter: function () {
            if (this.value !== null) {
              if (this.value === 0) {
                let min = Math.abs(this.axis.min ?? -1);
                let max = Math.abs(this.axis.max ?? 1);
                let x = (100 * min) / max;
                return x < 10 ? '' : '0';
              }
              return thousondSeparator(this.value as number, {
                suffix: '%',
              });
            } else return '';
          },
          style: {
            color: '#666',
            fontSize: '13px',
          },
          y: 5,
        },
        title: {
          text: '',
          style: {
            color: '#666',
          },
        },
        resize: {
          enabled: true,
        },
        opposite: false,
        gridLineWidth: 0,
        //tickAmount: 3,
        showFirstLabel: true,
        showLastLabel: true,
        plotLines: [
          {
            id: 'avg-line',
            value: avg.current,
            dashStyle: 'Solid',
            color: 'var(--text)',
            width: 1,
          },
        ],
      },
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        outside: true,
        borderRadius: 0,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter() {
          const p = this.points?.[0].point;
          if (!p) return '';
          return createTooltip(
            [
              {
                name: t('cancellationStatisticalNavDifference'),
                value: thousondSeparator(p.y, {
                  suffix: '%',
                }),
                color: conditionalColor(p.y, theme),
                dir: 'ltr',
              },
              {
                name: t('average'),
                value: thousondSeparator(avg.current, {
                  suffix: '%',
                }),
                color: 'var(--text)',
              },
            ],
            theme,
            dateFormat('%Y/%m/%d', this.x as number)
          );
        },
      },
      plotOptions: {
        column: {
          zones: [
            {
              value: 0,
              color: 'var(--red)',
            },
            {
              value: 100,
              color: 'var(--green)',
            },
            {
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--green)'],
                ],
              },
            },
          ],
        },
        series: {
          //turboThreshold: 0,
        },
      },
      series: [
        {
          type: 'column',
          dataGrouping: {
            enabled: false,
          },
          color: 'var(--green)',
          data: data
            .filter((x) => x.value !== null && x.value > 0)
            .map((x) => [x.date, x.value]),
          name: t('incomingMoney'),
          showInNavigator: false,
        },
        {
          type: 'column',
          dataGrouping: {
            enabled: false,
          },
          color: 'var(--red)',
          data: data
            .filter((x) => x.value !== null && x.value <= 0)
            .map((x) => [x.date, x.value]),
          name: t('incomingMoney'),
          showInNavigator: false,
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.md,
            },
            chartOptions: {
              // yAxis: {
              //   labels: {
              //     enabled: false
              //   }
              // }
            },
          },
        ],
      },
    });
    chartRef.current = chart;
    setTabInfo(tabKey, {
      chart,
      minDate,
      maxDate,
    });
  }, [data]);

  return (
    <div>
      <div className={styles.legendsWrapper}>
        <span />
        <CustomLegends
          legends={[
            {
              seriesIndex: 0,
              color: 'var(--text)',
              name: t('average'),
              key: 'average',
              symbolType: 'dash',
            },
          ]}
        />
      </div>
      <ChartContainer
        id={chartId}
        height={402}
        loading={loading}
        noData={!loading && !data?.length}
      />
    </div>
  );
};
export default NavCancellationStatisticalDiff;
