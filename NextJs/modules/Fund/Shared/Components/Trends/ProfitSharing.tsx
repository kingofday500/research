import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { toPersianDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, dateFormat, stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends, {
  LegendItem,
} from 'modules/Shared/Components/CustomLegends';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/shared/trend.charts.module.scss';
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';
import useProfitSharing from '../../Hooks/useProfitSharing';
const ProfitSharing = ({
  tabKey,
  isDaramadSabet,
  nationalCode,
}: {
  tabKey: string;
  isDaramadSabet?: boolean;
  nationalCode:string
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const [type, setType] = useState<'profitSharing' | 'effective' | 'yearly'>(
    'profitSharing'
  );
  const fundAvg = useRef<number>(0);
  const [loading, data] = useProfitSharing(nationalCode);
  const alongWithTheTrends = data?.fund.some(
    (x) => x.yearlyPercent || x.effectPercent
  ); //TODO: un comment this: detailsCtx?.fundTypeCode === FundTypeCode.darOraghBahadarBaDaraamadSabet || If one of the two properties have a value, we must display inputSelect;
  const legends = useMemo(() => {
    let items: LegendItem[] = [
      {
        seriesIndex: 0,
        key: 'fund',
        symbolType: 'square',
        color: 'var(--purple)',
        name: t('fund'),
        onClick: (idx) =>
          chartRef.current?.series[idx].setVisible(
            !chartRef.current?.series[idx].visible
          ),
      },
      {
        seriesIndex: 0,
        key: 'fundAvg',
        symbolType: 'dash',
        color: 'var(--text)',
        name: t('average'),
      },
    ];
    return items;
  }, [alongWithTheTrends]);

  // const coGroupAvg = useRef<number>(0); // uncomment when coGroup funds are available
  const calcAvg = useCallback(
    (minDateTime?: number, maxDateTime?: number): [number, number] => {
      if (!data?.fund.length) return [0, 0];
      let fundFilteredData = data.fund.filter(
        (x) =>
          (minDateTime ? x.date >= minDateTime : true) &&
          (maxDateTime ? x.date <= maxDateTime : true)
      );
      let filteredSum = fundFilteredData.reduce((acc, x) => {
        let v: number | null = 0;
        switch (type) {
          case 'effective':
            v = x.effectPercent;
            break;
          case 'yearly':
            v = x.yearlyPercent;
            break;
          default:
            v = x.value;
            break;
        }
        return (v ?? 0) + acc;
      }, 0);

      let coGroupFilteredData = data.coGroup.filter(
        (x) =>
          (minDateTime ? x.date >= minDateTime : true) &&
          (maxDateTime ? x.date <= maxDateTime : true)
      );
      let coGroupFilteredDataSum = coGroupFilteredData.reduce((acc, x) => {
        let v: number | null = 0;
        switch (type) {
          case 'effective':
            v = x.effectPercent;
            break;
          case 'yearly':
            v = x.yearlyPercent;
            break;
          default:
            v = x.value;
            break;
        }
        return (v ?? 0) + acc;
      }, 0);
      return [
        filteredSum ? Math.floor(filteredSum / fundFilteredData.length) : 0,
        coGroupFilteredDataSum
          ? Math.floor(coGroupFilteredDataSum / coGroupFilteredData.length)
          : 0,
      ];
    },
    [data, type]
  );
  useEffect(() => {
    if (loading || !data) return;
    let chartSeries: Highcharts.SeriesOptionsType[] = [];
    if (alongWithTheTrends) {
      switch (type) {
        case 'effective':
          chartSeries.push({
            name: t('fund'),
            type: 'column',
            color: 'var(--purple)',
            data: data.fund.map((x) => ({
              originalDate: x.date,
              x: new Date(x.date).setDate(1),
              y: x.effectPercent,
            })),
            showInNavigator: false,
            dataGrouping: {
              enabled: false,
            },
          });
          // chartSeries.push({   // uncomment when coGroup funds are available
          //   name: t("equalTypeFunds"),
          //   type: "column",
          //   color: "var(--turquise)",
          //   data: data.coGroup.map(x => [new Date(x.date).setDate(1), x.effectPercent]),
          //   showInNavigator: false,
          //   dataGrouping: {
          //     enabled: false,
          //   },
          // });
          break;
        case 'yearly':
          chartSeries.push({
            name: t('fund'),
            type: 'column',
            color: 'var(--purple)',
            data: data.fund.map((x) => ({
              originalDate: x.date,
              x: new Date(x.date).setDate(1),
              y: x.yearlyPercent,
            })),
            showInNavigator: false,
            dataGrouping: {
              enabled: false,
            },
          });
          // chartSeries.push({   // uncomment when coGroup funds are available
          //   name: t("equalTypeFunds"),
          //   type: "column",
          //   color: "var(--turquise)",
          //   data: data.coGroup.map(x => [new Date(x.date).setDate(1), x.yearlyPercent]),
          //   showInNavigator: false,
          //   dataGrouping: {
          //     enabled: false,
          //   },
          // });
          break;
        default:
          chartSeries.push({
            name: t('fund'),
            type: 'column',
            color: 'var(--purple)',
            data: data.fund.map((x) => ({
              originalDate: x.date,
              x: new Date(x.date).setDate(1),
              y: x.value,
            })),
            showInNavigator: false,
            dataGrouping: {
              enabled: false,
            },
          });
          // chartSeries.push({   // uncomment when coGroup funds are available
          //   name: t("equalTypeFunds"),
          //   type: "column",
          //   color: "var(--turquise)",
          //   data: data.coGroup.map(x => [new Date(x.date).setDate(1), x.value]),
          //   showInNavigator: false,
          //   dataGrouping: {
          //     enabled: false,
          //   },
          // });
          break;
      }
    } else {
      chartSeries.push({
        name: t('fund'),
        type: 'column',
        color: 'var(--purple)',
        data: data.fund.map((x) => ({
          originalDate: x.date,
          x: new Date(x.date).setDate(1),
          y: x.value,
        })),
        showInNavigator: false,
        pointPadding: 0,
        groupPadding: 0,
        pointRange: 30 * 24 * 3600 * 1000,
        dataGrouping: {
          enabled: false,
        },
      });
    }
    let initAvgs = calcAvg(filter.dates[0]?.getTime());
    fundAvg.current = initAvgs[0];
    const minDate = data.fund[0].date;
    const maxDate = data.fund[data.fund.length - 1].date;
    const chart = stockChart({
      chart: {
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        //height: 320,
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
        series: chartSeries.map((x) => ({
          ...x,
          dataLabels: {
            enabled: false,
          },
          marker: {
            enabled: false,
          },
        })) as Highcharts.SeriesOptionsType[],
        xAxis: {
          startOnTick: false,
          endOnTick: false,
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
        type: 'datetime',
        crosshair: chartCrosshair(theme),
        tickColor: 'var(--border)',
        lineColor: 'var(--border)',
        min:
          filter.range === ChartRangeType.All
            ? minDate
            : filter.dates[0]?.getTime(),
        max:
          filter.range === ChartRangeType.All
            ? maxDate
            : filter.dates[1]?.getTime(),
        ordinal: false,
        labels: {
          rotation: -45,
          align: 'left',
          allowOverlap: false,
          style: {
            fontSize: '13px',
          },
          formatter: function () {
            //return dateFormat('dd Y', this.value as number);
            var date = toPersianDate(this.value as 'string | Date | null', {
              month: '2-digit',
              year: 'numeric',
            });
            return date ?? '';
          },
        },
        tickPositioner: function (): number[] {
          if (data?.fund) {
            const positions: number[] = [];
            data?.fund?.forEach((point) => {
              if (point?.value !== null) {
                positions.push(new Date(point?.date).setDate(1));
              }
            });
            return positions;
          }
          return [];
        },
        events: {
          afterSetExtremes: function (x) {
            let avgs = calcAvg(x.min, x.max);
            fundAvg.current = avgs[0];
            // coGroupAvg.current = avgs[1]; // uncomment when coGroup funds are available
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
                  updating: false,
                  dates: [
                    x.min ? new Date(x.min) : null,
                    x.max ? new Date(x.max) : null,
                  ],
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
      yAxis: {
        crosshair: chartCrosshair(theme),
        showLastLabel: true,
        labels: {
          allowOverlap: false,
          formatter: function () {
            if (this.value !== null) {
              return thousondSeparator(this.value as number, {
                suffix: type === 'profitSharing' ? '' : '%',
              });
            } else return '';
          },
          style: {
            color: '#666',
            fontSize: '13px',
          },
          y: 4,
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
        gridLineWidth: 1,
        gridLineDashStyle: 'LongDash',
        plotLines: isDaramadSabet
          ? [
              {
                value: fundAvg.current,
                dashStyle: 'Solid',
                color: 'var(--text)',
                width: 1,
              },
              // {
              //   value: coGroupAvg.current,       // uncomment when coGroup funds are available
              //   dashStyle: "Solid",
              //   color: "var(--text)",
              //   width: 1
              // }
            ]
          : [
              {
                value: fundAvg.current,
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
        borderRadius: 0,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter() {
          const fundP: any = this.points?.[0].point;
          if (!fundP) return '';
          let prefix = type !== 'profitSharing' ? '%' : t('baseCurrency');
          let lbl = '';
          if (type === 'effective') lbl = t('effective');
          else if (type == 'yearly') lbl = t('yearly');
          let html = `
            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:rtl;color:${'var(--purple)'};font-size:.8125rem">
            <span style="display:inline-flex;gap:0.25rem;"><span>${lbl}</span> <span>${thousondSeparator(
              fundP.y
            )}<span>${prefix === '%' ? prefix : ''}</span><span> ${
              prefix !== '%' ? prefix : ''
            }</span></span></span>
            <span  style="display:inline-flex;gap:0.25rem;color:${'var(--text)'}"><span>${t(
              'average'
            )}</span> <span>${thousondSeparator(fundAvg.current)}<span>${
              prefix === '%' ? prefix : ''
            }</span><span> ${prefix !== '%' ? prefix : ''}</span></span></span>
            </div>
            `;
          if (false) {
            // true when coGroup funds are available
            // const coGroupP = this.points?.[1]?.point;
            // html += `
            // <div style="display:flex;flex-direction:column;gap:0.625rem;direction:rtl;color:${"var(--turquise)"};font-size:11px">
            // <span style="display:inline-flex;">${lbl} <span>${thousondSeparator(coGroupP?.y)} ${prefix}</span></span>
            // <span  style="display:inline-flex;gap:0.25rem;"><span>${t("average")}</span> <span>${thousondSeparator(coGroupAvg.current)}<span>${prefix === "%" ? prefix : ""}</span><span> ${prefix !== "%" ? prefix : ""}</span></span></span>
            // </div>
            // `;
          }

          return chartTooltipWrapper(
            `
            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;">
            <div style="display:flex;gap:0.625rem;">
            ${html}
            </div>
            <b style="font-size: .6875rem;opacity:0.5;">${dateFormat(
              '%Y/%m/%d',
              fundP.originalDate as number
            )}</b>
            </div>
            `,
            theme
          );
        },
      },
      plotOptions: {
        series: {
          pointPlacement: 'on',
        },
        column: {
          maxPointWidth: 20,
        },
      },
      series: chartSeries,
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
              legend: {
                align: 'right',
                alignColumns: false,
                y: -10,
                itemMarginBottom: 10,
              },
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
  }, [data, type]);
  useEffect(() => {
    let min = filter.dates[0]?.getTime();
    let max = filter.dates[1]?.getTime();
    if (
      chartRef.current &&
      (min !== chartRef.current?.xAxis[0].min ||
        max !== chartRef.current?.xAxis[0].max)
    ) {
      chartRef.current?.xAxis[0].setExtremes(min, max);
      if (data?.fund) {
        chartRef.current?.xAxis[0].update({
          tickPositioner:
            filter?.range === ChartRangeType.All
              ? function (): number[] {
                  const positions = [];
                  const maxVisibleTicks = 20;
                  const filteredPoints = data.fund.filter(
                    (point) => point?.value !== null
                  );
                  const totalPoints = filteredPoints?.length;
                  const step = Math.ceil(totalPoints / maxVisibleTicks);
                  for (let i = 0; i < totalPoints; i += step) {
                    positions.push(
                      new Date(filteredPoints[i]?.date).setDate(1)
                    );
                  }
                  return positions;
                }
              : function (): number[] {
                  const positions: number[] = [];
                  data.fund.forEach(function (point) {
                    if (point?.value !== null) {
                      positions.push(new Date(point?.date).setDate(1));
                    }
                  });
                  return positions;
                },
        });
      }
    }
  }, [filter]);
  return (
    <div>
      <div className={styles.title}>
        {alongWithTheTrends ? (
          <div className="selector">
            <Select onChange={(v) => setType(v as typeof type)} value={type}>
              <Select.Option value="profitSharing">
                {t('profitSharingPricePerUnit')}
              </Select.Option>
              <Select.Option value="effective">
                {t('effectiveProftSharingProcess')}
              </Select.Option>
              <Select.Option value="yearly">
                {t('proftSharingProcessAnnualEquvalent')}
              </Select.Option>
            </Select>
            <InfoTooltip title={t('fundProfitSharingHint')} />
          </div>
        ) : (
          <span />
        )}
        <CustomLegends legends={legends} />
      </div>
      <ChartContainer
        id={chartId}
        height={382}
        loading={loading}
        noData={!data?.fund.length && !data?.coGroup.length}
      />
    </div>
  );
};
export default ProfitSharing;
