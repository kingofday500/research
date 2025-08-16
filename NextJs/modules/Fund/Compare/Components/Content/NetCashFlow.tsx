import { mergeClass } from 'helpers/utils/string';
import { SeriesOptionsType } from 'highcharts';
import context from 'modules/Fund/Compare/Context/CompareContext';
import { CashFlowWithAUM } from 'modules/Fund/Shared/Models';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import RangeButtons from 'modules/Shared/Components/RangeButtons';
import styles from 'public/styles/app/fund/compare/net-cash-flow.module.scss';
import { useCallback, useContext, useEffect, useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import { useTranslation } from 'react-i18next';
import { Select, Switch } from 'react-kod';
import FiltersContext from '../../Context/FiltersContext';
import useDateRanges from '../../Hooks/useDateRanges';
import useFormatForActivityDate from '../../Hooks/useFormatForActivityDate';
import useNetCashFlow from '../../Hooks/useNetCashFlow';
import { DateState } from '../../Models/ActivityStartFund';
import { NetCashFlowResult } from '../../Models/index';
import ActivityStartDateTimeLine from '../ActivityStartDate';
import CombineColumnChart from '../CombineColumnChart';
import ChartWrapper from './ChartFilter';

const NetCashFlow = () => {
  const [series, setSeries] = useState<SeriesOptionsType[]>([]);
  const [dateState, setDateState] = useState<DateState>({
    date: [null, null],
    dateRange: [null, null],
  });
  const [loading, data] = useNetCashFlow();
  const ctx = useContext(context);
  const { filter } = useContext(FiltersContext);
  const { t } = useTranslation();
  const formatDataForActivityDate = useFormatForActivityDate();
  const dateRange = useDateRanges(dateState);
  const [showInPrercent, toggleShowInPercent] = useState<boolean>(false);
  const [type, setType] = useState<
    'aggrigatedNetCashFlow' | 'dailyNetCashFlow'
  >('aggrigatedNetCashFlow');
  const aggrigateData = useCallback(
    (min?: number, max?: number): NetCashFlowResult => {
      if (!data) return {};
      return Object.keys(data).reduce((acc: NetCashFlowResult, nc) => {
        const beforeStartRange = filter.dates[0]
          ? data[nc].data
              .filter((c) => c.date < filter.dates[0]?.getTime()!)
              .reverse()[0]
          : null;
        acc[nc] = {
          data: data[nc].data
            .filter(
              (x) =>
                x.value !== null &&
                (min ? x.date >= min : true) &&
                (max ? x.date <= max : true)
            )
            .reduce((acc: CashFlowWithAUM[], x, idx) => {
              let value =
                idx === 0
                  ? x.value
                  : (acc[idx - 1].value ?? 0) + (x.value ?? 0);
              if (
                value !== null &&
                showInPrercent &&
                beforeStartRange &&
                beforeStartRange.aum
              )
                value = (value / beforeStartRange.aum) * 100;
              return [
                ...acc,
                {
                  date: x.date,
                  aum: x.aum,
                  value,
                },
              ];
            }, []),
          activityStartDate: data[nc].activityStartDate,
        };
        return acc;
      }, {});
    },
    [data, showInPrercent]
  );
  const transformDataByType = useCallback(
    (data: NetCashFlowResult, type: 'aggrigatedNetCashFlow' | 'dailyNetCashFlow') => {
      if (!data) return {};
  
      if (type === 'dailyNetCashFlow') {
        return showInPrercent
          ? Object.keys(data).reduce((acc: NetCashFlowResult, nc) => {
              acc[nc] = {
                data: data[nc].data.reduce(
                  (acc: CashFlowWithAUM[], item, idx) => {
                    return [
                      ...acc,
                      {
                        date: item.date,
                        aum: item.aum,
                        value:
                          idx === 0
                            ? item.value
                            : ((item.value ?? 0) / (acc[idx - 1].aum ?? 1)) * 100,
                      },
                    ];
                  },
                  []
                ),
                activityStartDate: data[nc].activityStartDate,
              };
              return acc;
            }, {})
          : data;
      } else {
        return aggrigateData(
          dateState.date[0]?.getTime(),
          dateState.date[1]?.getTime()
        );
      }
    },
    [showInPrercent, aggrigateData, dateState]
  );
  useEffect(() => {
    if (!data) return;
  
    let processedData = transformDataByType(data, type);
    let chartSeries: Highcharts.SeriesOptionsType[] = [];
    let minDate: number | null = null;
    let maxDate: number | null = null;
    let idx = -1;
  
    for (let fund of ctx?.fundsInfo ?? []) {
      idx++;
      let targetFund = processedData[fund.nationalCode]?.data;
      if (!targetFund) continue;
      if (targetFund.length) {
        minDate =
          minDate === null
            ? targetFund[0].date
            : Math.min(minDate, targetFund[0].date);
        maxDate =
          maxDate === null
            ? targetFund[targetFund.length - 1].date
            : Math.max(maxDate, targetFund[targetFund.length - 1].date);
      }
      chartSeries.push({
        name: ReactDOMServer.renderToString(
          <ManageNameFund fundData={fund} justShowFundSymbol />
        ),
        type: 'column',
        color: 'var(--green)',
        negativeColor: 'var(--red)',
        data: targetFund.map((x) => [x.date, x.value]),
        showInNavigator: true,
        ...(Object.keys(data).length > 1 && { yAxis: idx }),
        custom: {
          nc: fund.nationalCode,
          color: fund.color,
        },
        dataGrouping: {
          enabled: false,
        },
      });
    }
    
    setSeries(chartSeries);
    setDateState((prev) => ({
      ...prev,
      dateRange: [minDate ? new Date(minDate) : null, maxDate ? new Date(maxDate) : null],
      date: [minDate ? new Date(minDate) : null, maxDate ? new Date(maxDate) : null],
    }));
  }, [data, type, showInPrercent]);
  return (
    <div
      id="net-cash-flow"
      className={mergeClass(
        styles['net-cash-flow'],
        'vertical-scroll-bar tab-body'
      )}
      data-testid="net-cash-flow"
    >
      <div>
        <div className={styles.heading}>
          <ChartWrapper min={filter.dates[0]} max={filter.dates[1]} />
          <div className={styles.wrapper_toggle_and_select}>
            <div className={styles.toggle}>
              <Switch
                checked={showInPrercent}
                onChange={() => toggleShowInPercent((s) => !s)}
              />
              <label>{t('percentage')}</label>
            </div>
            <Select
              // popupTargetId="fullscreen_wrapper"
              onChange={(v) => setType(v as typeof type)}
              value={type}
            >
              <Select.Option value="dailyNetCashFlow">
                {t('daily')}
              </Select.Option>
              <Select.Option value="aggrigatedNetCashFlow">
                {t('aggregiated')}
              </Select.Option>
            </Select>
          </div>
        </div>
        <CombineColumnChart
          loading={loading}
          series={series}
          showInPercent={showInPrercent}
          date={dateState}
          disableDateRange
        />
      </div>
      <div className="wrapper_bottom_details">
        <RangeButtons
          range={filter.range}
          onClick={dateRange.handleChangeRange}
          ranges={dateRange.newRanges}
        />

        <ActivityStartDateTimeLine
          items={formatDataForActivityDate(data as any) ?? []}
        />
      </div>
    </div>
  );
};
export default NetCashFlow;
