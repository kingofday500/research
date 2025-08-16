import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { conditionalColor } from 'helpers/utils/color';
import { convertDateTimeToFaDate } from 'helpers/utils/date';
import { formatNumber } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import {
  AxisTickPositionsArray,
  StockChart,
  dateFormat,
  stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import sharedContext from 'modules/Shared/Context';
import { TAggregateOrDailyColumnChart } from 'modules/Shared/Models/Chart';
import styles from 'public/styles/app/shared/aggregate-or-daily-column-chart.module.scss';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';
enum EnumCashFlowType {
  daily = 'daily',
  aggregation = 'aggregation',
}

const AggregateOrDailyColumnChart = ({
  data,
  loading,
  afterSetExtremes,
  inputSelectPopupTargetId,
  min,
  max,
  showAll,
  height = '100%',
  chartId,
  onChartReady,
}: {
  data: TAggregateOrDailyColumnChart[] | null;
  loading: boolean;
  afterSetExtremes?: (x: any) => void;
  inputSelectPopupTargetId?: string;
  min?: number;
  max?: number;
  showAll?: boolean;
  height?: string | number;
  chartId: string;
  onChartReady?: (chart: StockChart) => void;
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const [toggle, setToggle] = useState({
    positive: true,
    negative: true,
  });
  const [cashFlowType, setCashFlowType] = useState<EnumCashFlowType>(
    EnumCashFlowType.daily
  );

  const aggregateData = (
    min?: number,
    max?: number
  ): TAggregateOrDailyColumnChart[] => {
    if (!data) return [];

    const dataBetweenRange = data.filter(
      (x) =>
        (min ? x.date >= min : true) &&
        (max ? x.date <= max : true) &&
        x.buy !== null &&
        x.sell !== null
    );

    const result = dataBetweenRange.reduce(
      (acc: TAggregateOrDailyColumnChart[], x, idx) => {
        const dailyValue = x.buy! - x.sell!;
        const cumulativeValue =
          idx === 0 ? dailyValue : acc[idx - 1].value! + dailyValue;

        return [
          ...acc,
          {
            date: x.date,
            buy: x.buy,
            sell: x.sell,
            value: cumulativeValue,
          },
        ];
      },
      []
    );

    return result;
  };

  const dailyData = (
    min?: number,
    max?: number
  ): TAggregateOrDailyColumnChart[] => {
    if (!data) return [];

    return data
      .filter(
        (x) => (min ? x.date >= min : true) && (max ? x.date <= max : true)
      )
      .map((x) => {
        if (x.buy === null || x.sell === null) {
          return {
            date: x.date,
            buy: x.buy,
            sell: x.sell,
            value: null,
          };
        }

        const value = x.buy - x.sell;
        return {
          date: x.date,
          buy: x.buy,
          sell: x.sell,
          value,
        };
      });
  };

  const aggregatedDataForAll = useMemo(() => aggregateData(), [data]);
  const setChart = (type: EnumCashFlowType) => {

    if (max !== undefined && min !== undefined) {
      const maxFa = convertDateTimeToFaDate(new Date(max));
      const minFa = convertDateTimeToFaDate(new Date(min));

    }

    let dt =
      type === EnumCashFlowType.daily
        ? dailyData(min, max)
        : aggregateData(min, max);
    const chart = stockChart({
      chart: {
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        // height: 290,
        marginTop: 16,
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
            data: (
              (type === EnumCashFlowType.daily ? data : aggregatedDataForAll) ??
              []
            ).map((x) => ({
              x: x.date,
              y: x.buy! - x.sell!,
              color: conditionalColor(x.value, theme),
            })),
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
        min: showAll ? data?.[0].date : min,
        max: showAll ? data?.[data.length - 1].date : max,
        startOnTick: false,
        endOnTick: false,
        showFirstLabel: false,
        tickColor: 'var(--border)',
        lineColor: 'var(--border)',
        labels: {
          align: 'left',
          style: {
            fontSize: '13px',
          },
        },
        events: {
          afterSetExtremes: function (x) {
            let extremDt =
              (type === EnumCashFlowType.daily
                ? dailyData(x.min, x.max)
                : aggregateData(x.min, x.max)) ?? [];
            this.series[0].setData(
              extremDt.map((d) => {
                return {
                  x: d.date,
                  y: d.value! > 0 ? d.value : null,
                };
              })
            );
            this.series[1].setData(
              extremDt.map((d) => {
                return {
                  x: d.date,
                  y: d.value! < 0 ? d.value : null,
                };
              })
            );
            afterSetExtremes?.(x);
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
              return formatNumber(this.value as number, { prefix: '' });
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
        //tickAmount: 3,
        showFirstLabel: true,
        showLastLabel: true,
        tickPositioner: function (): AxisTickPositionsArray {
          return [this.min ?? -1, 0, this.max ?? 1];
        },
      },
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        borderRadius: 0,
        borderWidth: 0,
        // outside: true,
        backgroundColor: 'transparent',
        formatter() {
          const p:any = this.points?.[0].point;
          if (!p) return '';
          return createTooltip(
            [
              {
                name: t('realCashFlow'),
                value: formatNumber(p.y, { prefix: '' }),
                colorForValue: true,
                color: conditionalColor(p.y, theme),
              },
            ],
            theme,
            dateFormat('%Y/%m/%d', this.x as number)
          );
        },
      },
      plotOptions: {
        series: {
          turboThreshold: 0,
        },
      },
      series: [
        {
          type: 'column',
          borderRadius: 0,
          color: 'var(--green)',
          data: dt.map((x) => ({
            x: x.date,
            y: x.value! > 0 ? x.value : null,
          })),
          name: t('inFlowCash'),
          showInNavigator: false,
          dataGrouping: {
            enabled: false,
          },
        },
        {
          type: 'column',
          borderRadius: 0,
          color: 'var(--red)',
          data: dt.map((x) => ({
            x: x.date,
            y: x.value! < 0 ? x.value : null,
          })),
          name: t('outFlowCash'),
          showInNavigator: false,
          // visible: toggle.negative,
          dataGrouping: {
            enabled: false,
          },
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.md,
            },
            chartOptions: {
              // navigator: {
              //   enabled: false,
              // },
              tooltip: {
                formatter() {
                  const p = this.points?.[0].point;
                  if (!p) return '';
                  return createTooltip(
                    [
                      {
                        name: t('realCashFlow'),
                        value: formatNumber(p.y, { prefix: '' }),
                        colorForValue: true,
                        color: conditionalColor(p.y, theme),
                      },
                    ],
                    theme,
                    dateFormat('%Y/%m/%d', this.x as number),
                    styles.tooltipWrapper
                  );
                },
              },
              chart: {
                animation: false,
              },
              plotOptions: {
                series: {
                  boostThreshold: 10000,
                },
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
    if (loading || !data?.length) return;
    setChart(cashFlowType);
  }, [data, cashFlowType]);
  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.series[0].setVisible(toggle.positive);
      chartRef.current.series[1].setVisible(toggle.negative);
    }
  }, [toggle]);
  return (
    <div
      id="aggregate-or-daily-column-chart-wrapper"
      className={styles.wrapper}
    >
      <div className={styles.header}>
        <Select
          popupTargetId={inputSelectPopupTargetId}
          value={cashFlowType}
          onChange={(v) => setCashFlowType(v as EnumCashFlowType)}
        >
          <Select.Option value={EnumCashFlowType.aggregation}>
            {t('aggregiated')}
          </Select.Option>
          <Select.Option value={EnumCashFlowType.daily}>
            {t('daily')}
          </Select.Option>
        </Select>
        <CustomLegends
          className={styles.aggregateLegends}
          legends={[
            {
              seriesIndex: 0,
              color: 'var(--green)',
              name: t('inFlowCash'),
              key: 'inFlowCash',
              symbolType: 'square',
              onClick: (idx) =>
                setToggle((s) => ({ ...s, positive: !s.positive })),
            },
            {
              seriesIndex: 1,
              color: 'var(--red)',
              name: t('outFlowCash'),
              key: 'outFlowCash',
              symbolType: 'square',
              onClick: (idx) =>
                setToggle((s) => ({ ...s, negative: !s.negative })),
            },
          ]}
        />
      </div>
      <ChartContainer
        id={chartId}
        height={height}
        loading={loading}
        noData={!loading && !data?.length}
      />
    </div>
  );
};
export default AggregateOrDailyColumnChart;
