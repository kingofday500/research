import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { conditionalColor } from 'helpers/utils/color';
import { formatNumber, mergeClass } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import {
  AxisTickPositionsArray,
  StockChart,
  dateFormat,
  stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/shared/trend.charts.module.scss';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Select, Switch, Tooltip } from 'react-kod';
import useNetIssuanceCancellation from '../../Hooks/useNetIssuanceCancellation';
import { CashFlowWithAUM } from '../../Models';
type CashFlowType = 'daily' | 'aggregation';

const NetIssuanceCancellation = ({
  tabKey,
  nationalCode,
}: {
  tabKey: string;
  nationalCode: string;
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const [loading, data] = useNetIssuanceCancellation(nationalCode);
  const [toggle, setToggle] = useState({
    positive: true,
    negative: true,
  });
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const [percentage, togglePercentage] = useState(false);
  const [cashFlowType, setCashFlowType] = useState<CashFlowType>('aggregation');
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const aggrigateData = (min?: number, max?: number): CashFlowWithAUM[] => {
    if (!data) return [];
    const fromPoint = data.filter(
      (c) => (min ? c.date >= min : true) && c.value !== null
    )[0];
    if (!fromPoint) return [];
    let aum: number | null = null;
    if (percentage) {
      let before = data.filter((c) => c.date < fromPoint.date && c.aum != null);
      if (!before.length) return [];
      aum = before[before.length - 1].aum;
    }
    if (percentage && aum === null) return [];
    const dataBetweenRange = data.filter(
      (x) =>
        x.value !== null &&
        (min ? x.date >= min : true) &&
        (max ? x.date <= max : true)
    );
    const result = dataBetweenRange.reduce((acc: CashFlowWithAUM[], x, idx) => {
      let v = x.value ?? 0;
      let value = x.value;
      let sum = idx === 0 ? v : v + (acc[idx - 1].sum ?? 0);
      if (value !== null && percentage) {
        value = (sum / aum!) * 100;
      } else value = sum;
      return [
        ...acc,
        {
          date: x.date,
          aum: x.aum,
          sum,
          value: value,
        },
      ];
    }, []);
    return result;
  };
  const dailyData = (min?: number, max?: number): CashFlowWithAUM[] => {
    if (!data) return [];
    if (!percentage)
      return data
        .filter(
          (x) =>
            x.value !== null &&
            (min ? x.date >= min : true) &&
            (max ? x.date <= max : true)
        )
        .map((x, idx) => ({
          date: x.date,
          aum: x.aum,
          value: x.value,
        }));
    else {
      return data.map((x, idx) => {
        if (
          x.value === null ||
          idx === 0 ||
          (min ? x.date < min : false) ||
          (max ? x.date > max : false)
        )
          return {
            date: x.date,
            aum: x.aum,
            value: x.value,
          };
        else {
          const aum = data[idx - 1].aum;
          if (aum === null)
            return {
              date: x.date,
              aum: x.aum,
              value: x.value,
            };
          else
            return {
              date: x.date,
              aum: x.aum,
              value: (x.value! * 100) / aum,
            };
        }
      });
    }
  };
  const aggrigatedDataForAll = useMemo(
    () => aggrigateData(),
    [data, percentage]
  );
  const setChart = (type: CashFlowType) => {
    let dt =
      type === 'daily'
        ? dailyData(filter.dates[0]?.getTime(), filter.dates[1]?.getTime())
        : aggrigateData(filter.dates[0]?.getTime(), filter.dates[1]?.getTime());
    const minDate = data![0]?.date;
    const maxDate = data![data!.length - 1]?.date;
    const chart = stockChart({
      chart: {
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        height: 290,
        marginTop: 16,
        plotShadow: false,
        spacingLeft: 5,
        spacingRight: 5,
        spacingBottom: 4,
        spacingTop: 10,
        style: {
          fontFamily: 'inherit',
        },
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
            data: ((type === 'daily' ? data : aggrigatedDataForAll) ?? []).map(
              (x) => ({
                x: x.date,
                y: x.value,
                color: conditionalColor(x.value, theme),
              })
            ),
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
              (type === 'daily'
                ? dailyData(x.min, x.max)
                : aggrigateData(x.min, x.max)) ?? [];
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
              return formatNumber(this.value as number, {
                prefix: percentage ? '%' : '',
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
        backgroundColor: 'transparent',
        formatter() {
          const p = this.points?.[0].point;
          if (!p) return '';
          return createTooltip(
            [
              {
                name: t('netIssuanceCancellation'),
                value: formatNumber(p.y, { prefix: percentage ? '%' : '' }),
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
          name: t('netIssue'),
          showInNavigator: false,
          visible: toggle.positive,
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
          name: t('netCancellation'),
          showInNavigator: false,
          visible: toggle.negative,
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
              chart: {
                animation: false,
              },
              plotOptions: {
                series: {
                  boostThreshold: 10000,
                },
              },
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
    setTabInfo(tabKey, {
      chart,
      minDate: minDate,
      maxDate: maxDate,
    });
    chartRef.current = chart;
  };
  useEffect(() => {
    if (loading || !data) return;
    setChart(cashFlowType);
  }, [data, cashFlowType, toggle, percentage]);
  return (
    <>
      <div className={styles.title}>
        <div className={mergeClass(styles.hx, 'select-hx')}>
          <div className="type">
            <Select
              value={cashFlowType}
              onChange={(v) => setCashFlowType(v as CashFlowType)}
            >
              <Select.Option value="aggregation">
                {t('aggregiated')}
              </Select.Option>
              <Select.Option value="daily">{t('daily')}</Select.Option>
            </Select>
          </div>
          <Tooltip title={t('netCashFlowDescriptionTooltip')}>
            <span className={styles.tooltip}>
              <InfoIcon size={16} />
            </span>
          </Tooltip>
        </div>
        {/* {disablePercentToggle && */}
        <div className={styles.toggle}>
          <Switch
            checked={percentage}
            onChange={() => togglePercentage((s) => !s)}
          />
          <label>{t('percentage')}</label>
        </div>
        {/* } */}
        <CustomLegends
          legends={[
            {
              seriesIndex: 0,
              color: 'var(--green)',
              name: t('netIssue'),
              key: 'netIssue',
              symbolType: 'square',
              onClick: (idx) =>
                setToggle((s) => ({ ...s, positive: !s.positive })),
            },
            {
              seriesIndex: 1,
              color: 'var(--red)',
              name: t('netCancellation'),
              key: 'netCancellation',
              symbolType: 'square',
              onClick: (idx) =>
                setToggle((s) => ({ ...s, negative: !s.negative })),
            },
          ]}
        />
      </div>
      <ChartContainer
        id={chartId}
        height={290}
        loading={loading}
        noData={!loading && !data?.length}
      />
    </>
  );
};
export default NetIssuanceCancellation;
