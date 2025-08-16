import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import createLegend from 'helpers/utils/createLegend';
import { substractDate } from 'helpers/utils/date';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, dateFormat, stockChart } from 'highcharts/highstock';
import context from 'modules/Fund/Compare/Context/CompareContext';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import RangeButtons from 'modules/Shared/Components/RangeButtons';
import sharedContext from 'modules/Shared/Context';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/compare/profit-sharing.module.scss';
import { useContext, useEffect, useRef, useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';
import FiltersContext from '../../Context/FiltersContext';
import useCalculateProfitSharingAverages from '../../Hooks/useCalculateProfitSharingAverages';
import useDateRanges from '../../Hooks/useDateRanges';
import useFormatForActivityDate from '../../Hooks/useFormatForActivityDate';
import useProfitSharing from '../../Hooks/useProfitSharing';
import { DateState } from '../../Models/ActivityStartFund';
import ActivityStartDateTimeLine from '../ActivityStartDate';
import Average from './Avrage';
import ChartWrapper from './ChartFilter';
export type TTypeData = 'effective' | 'yearly' | 'profitSharing';
const ProfitSharing = () => {
  const { t } = useTranslation();
  const chartRef = useRef<StockChart | null>(null);
  const [loading, data] = useProfitSharing();
  const ctx = useContext(context);
  const formatDataForActivityDate = useFormatForActivityDate();
  const { filter, setFilter } = useContext(FiltersContext);
  const { theme } = useContext(sharedContext);
  const [type, setType] = useState<TTypeData>('profitSharing');
  const noDataCondition =
    !loading &&
    (!data?.result ||
      !Object.values(data?.result).some((x) => !!x.data.length));
  const [dateState, setDateState] = useState<DateState>({
    date: [null, null],
    dateRange: [null, null],
  });
  const min = filter.dates[0]?.getTime();
  const max = filter.dates[1]?.getTime();
  if (
    (chartRef.current && min !== chartRef.current?.xAxis[0].min) ||
    max !== chartRef.current?.xAxis[0].max
  ) {
    chartRef.current?.xAxis[0].setExtremes(min, max);
  }
  const dateRange = useDateRanges(dateState);

  const averages = useCalculateProfitSharingAverages(
    data?.result!,
    type,
    filter
  );

  useEffect(() => {
    if (!data?.result) return;
    let chartSeries: Highcharts.SeriesOptionsType[] = [];
    let minDate: number | null = null;
    let maxDate: number | null = null;
    let idx = -1;
    for (let fund of ctx?.fundsInfo ?? []) {
      idx++;
      let targetFund = data?.result?.[fund.nationalCode]?.data;
      let targetData;
      if (!targetFund) continue;
      if (targetFund.length) {
        minDate =
          minDate === null
            ? targetFund[0]?.date
            : minDate < targetFund[0].date
              ? minDate
              : targetFund[0].date;
        maxDate =
          maxDate === null
            ? targetFund[targetFund.length - 1]?.date
            : maxDate < targetFund[targetFund.length - 1].date
              ? targetFund[targetFund.length - 1].date
              : maxDate;
      }
      switch (type) {
        case 'effective':
          targetData = targetFund.map((x) => ({
            originalDate: x.date,
            x: new Date(x.date).setDate(1),
            y: x.effectPercent,
          }));
          break;
        case 'yearly':
          targetData = targetFund.map((x) => ({
            originalDate: x.date,
            x: new Date(x.date).setDate(1),
            y: x.yearlyPercent,
          }));
          break;
        default:
          targetData = targetFund.map((x) => ({
            originalDate: x.date,
            x: new Date(x.date).setDate(1),
            y: x.value,
          }));
          break;
      }
      chartSeries.push({
        name: ReactDOMServer.renderToString(
          <ManageNameFund fundData={fund} justShowFundSymbol />
        ),
        type: 'column',
        color: fund.color,
        data: targetData,
        showInNavigator: false,
        custom: {
          nc: fund.nationalCode,
        },
        dataGrouping: {
          enabled: false,
        },
      });
    }
    chartRef.current = stockChart({
      chart: {
        renderTo: 'profit-sharing-chart',
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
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
      title: {
        text: '',
      },
      credits: {
        enabled: false,
      },
      legend: {
        enabled: true,
        align: 'left',
        verticalAlign: 'top',
        rtl: true,
        useHTML: true,
        symbolWidth: 0,
        symbolHeight: 0,
        symbolRadius: 0,
        x: 5,
        itemMarginBottom: 15,
        squareSymbol: false,
        labelFormatter: function () {
          return createLegend(
            this.name,
            (chartSeries[this.index] as any).color as string,
            'square'
          );
        },
      },
      xAxis: {
        ordinal: false,
        crosshair: chartCrosshair(theme),
        min: dateState.date[0]?.getTime(),
        max: dateState.date[1]?.getTime(),
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        endOnTick: true,
        startOnTick: true,
        showLastLabel: true,
        showFirstLabel: true,
        labels: {
          align: 'left',
          style: {
            fontSize: '13px',
          },
        },
      },
      yAxis: {
        crosshair: chartCrosshair(theme),
        // max: chartSeries.some((item: any) => item.data.some((x: any) => x[1] > 100)) ? 120 : null,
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
          y: 5,
        },
        showLastLabel: true,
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
      },
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        backgroundColor: 'transparent',
        borderRadius: 0,
        borderWidth: 0,
        formatter() {
          let html = '';
          for (let p of this.points ?? []) {
            let nc = chartSeries[p.series.index].custom?.nc;
            if (!nc) continue;
            let dataItem = data?.result?.[nc].data.find(
              (x) => new Date(x.date).setDate(1) === p.x
            );
            const fundP: any = this.points?.[0].point;
            if (!fundP) continue;
            html += `
                            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:rtl;color:${p.color};">
                            <span style="display:inline-flex;gap:2px">${thousondSeparator(dataItem?.value)}<span>${t('baseCurrency')}</span></span>
                            ${type !== 'profitSharing' ? `<span style="display:inline-flex;">${t(type.toString())} ${thousondSeparator(p.y)}<span>%</span></span>` : ''}
                             <b style="font-size: .6875rem;opacity:0.5;">${dateFormat('%Y/%m/%d', fundP.originalDate as number)}</b>
                            </div>`;
          }
          return chartTooltipWrapper(
            `
                        <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;">
                        <div style="display:flex;gap:0.625rem; font-size:.8125rem">
                        ${html}
                        </div>
                        </div>
                        `,
            theme
          );
        },
      },
      plotOptions: {
        column: {
          maxPointWidth: 20,
        },
      },
      series: chartSeries,
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.lg,
            },

            chartOptions: {
              xAxis: {
                showFirstLabel: false,
              },
              chart: {
                animation: false,
              },
            },
          },
        ],
      },
    });
    setDateState({
      ...dateState,
      date: [
        minDate ? new Date(minDate) : null,
        maxDate ? new Date(maxDate) : null,
      ],
      dateRange: [
        minDate ? new Date(minDate) : null,
        maxDate ? new Date(maxDate) : null,
      ],
    });
    if (maxDate)
      setFilter({
        dates: [
          substractDate({
            offset: 1,
            type: 'year',
            startDate: new Date(maxDate),
          }),
          new Date(maxDate),
        ],
        range: ChartRangeType.OneYear,
      });
  }, [loading, type, ctx?.fundsInfo]);
  // useEffect(() => {
  //     chartRef.current?.reflow();
  // }, [])
  return (
    <div
      id="profit-sharing"
      className={mergeClass(
        styles['profit-sharing'],
        'vertical-scroll-bar tab-body'
      )}
    >
      {/* <div > */}
      <div className={styles.heading}>
        <ChartWrapper min={new Date(data?.activityStartDate!)} max={new Date(data?.lastTrendDate!)} />
        <Select
          // popupTargetId="fullscreen_wrapper"
          onChange={(v) => setType(v as typeof type)}
          value={type}
        >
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
      </div>
      <div className={styles.wrapper}>
        <ChartContainer
          id="profit-sharing-chart"
          height={'100%'}
          // mobileHeight="400px"
          loading={loading}
          noData={noDataCondition}
        />
        {/* </div> */}
      </div>
      <div className="wrapper_bottom_details">
        <RangeButtons
          range={filter.range}
          onClick={dateRange.handleChangeRange}
          ranges={dateRange.newRanges}
        />
        <Average data={averages} />
        <ActivityStartDateTimeLine
          items={formatDataForActivityDate(data as any) ?? []}
        />
      </div>
    </div>
  );
};
export default ProfitSharing;
