import { apiMaskAddresses } from 'config/api/addresses';
// import { SeriesOptionsType, StockChart} from 'highcharts/highstock';
import { convertToDateTime } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import context from 'modules/Fund/Compare/Context/CompareContext';
import GroupColumnChartWithDataList, {
  TChartSeries,
} from 'modules/Shared/Components/Charts/GroupColumnChartWithDataList';
import DateRange from 'modules/Shared/Components/DateRange';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/fund/compare/returns.module.scss';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import useFormatForActivityDate from '../../Hooks/useFormatForActivityDate';
import { FundCompareOperation } from '../../Models/index';
import ActivityStartDateTimeLine from '../ActivityStartDate';

const Returns = () => {
  const { t } = useTranslation();
  const ctx = useContext(context);
  const formatDataForActivityDate = useFormatForActivityDate();
  const [date, setDate] = useState<Date | null>(null);
  const [getFunds, loading, res] = useApi<FundCompareOperation>({
    initLoading: true,
  });
  const biggestDate = () => {
    let biggestDate = null;
    for (const key in res) {
      const activityStartDate = res[key].fundReturnsModel.fundDate;
      if (!biggestDate || (activityStartDate ?? '') > biggestDate) {
        biggestDate = activityStartDate;
      }
    }
    return biggestDate;
  };
  useEffect(() => {
    const q = ctx?.fundsInfo
      .map((fund) => `nationalCode=${fund.nationalCode}`)
      .join('&');
    getFunds.get(
      `${apiMaskAddresses.fundCompareOperation}?${q}${
        date ? `&to=${date.toISOString()}` : ''
      }`
    );
  }, [ctx?.fundsInfo, date]);

  const chartSeries = Object.keys(res ?? {})
  .map((fund, idx) => {
    let targetFund = res?.[fund];
    let currentFund = ctx?.fundsInfo.find((c) => c.nationalCode === fund);
    return {
      name:
        currentFund?.nickName ??
        currentFund?.symbol ??
        currentFund?.name ??
        '',
      type: 'column' as const, // Explicitly set as 'column'
      id: fund,
      custom: {
        data: [
          {
            label: t('fromStartingActivity'),
            value: targetFund?.fundReturnsModel?.allTime,
          },
          {
            label: t('fiveYearNumeric'),
            value: targetFund?.fundReturnsModel?.fiveYear,
          },
          {
            label: t('oneYearNumeric'),
            value: targetFund?.fundReturnsModel?.year,
          },
          {
            label: t('sixMonthNumeric'),
            value: targetFund?.fundReturnsModel?.sixMonth,
          },
          {
            label: t('threeMonthNumeric'),
            value: targetFund?.fundReturnsModel?.threeMonth,
          },
          {
            label: t('oneMonthNumeric'),
            value: targetFund?.fundReturnsModel?.month,
          },
        ],
        checkBoxId: `${fund}-chb`,
      },
      data: [
        targetFund?.fundReturnsModel?.allTime,
        targetFund?.fundReturnsModel?.fiveYear,
        targetFund?.fundReturnsModel?.year,
        targetFund?.fundReturnsModel?.sixMonth,
        targetFund?.fundReturnsModel?.threeMonth,
        targetFund?.fundReturnsModel?.month,
      ].map((value) =>
        value && value > 100
          ? {
              y: 120,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, currentFund?.color ?? '#000000'], // Fallback color
                ],
              },
            }
          : { y: value } 
      ),
      color: currentFund?.color ?? '#000000', // Fallback color
    };
  })
  .filter((x) => ctx?.fundsInfo.some((fund) => fund.nationalCode === x.id));
  return (
    <div
      id="returns"
      className={mergeClass(styles.returns, 'vertical-scroll-bar tab-body')}
    >
      <DateRange
        values={[null, date ?? convertToDateTime(biggestDate()!)]}
        onChange={(value) => {
          setDate(value[1]);
        }}
        max={date}
        disabled={[true, false]}
      />
      <GroupColumnChartWithDataList
        id="compare-return-chart"
        loading={loading}
        chartSeries={chartSeries as TChartSeries}
      />
      <ActivityStartDateTimeLine
        items={formatDataForActivityDate(res as any) ?? []}
      />
    </div>
  );
};
export default Returns;
