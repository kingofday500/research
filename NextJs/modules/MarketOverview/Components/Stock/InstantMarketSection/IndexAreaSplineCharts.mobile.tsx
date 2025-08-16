import { conditionalColor } from 'helpers/utils/color';
import { toPersianDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import highstock, { dateFormat } from 'highcharts/highstock';
import ColoredLineChart, {
  TDataItem,
} from 'modules/Shared/Components/Charts/ColoredAreaSplineChart';
import sharedContext from 'modules/Shared/Context';
import useHistoricalIndex from 'modules/Shared/Hooks/useHistoricalIndex';
import {
  Market,
  Range,
  TIndexDataValueDate,
} from 'modules/Shared/Models/IndexAreaSplineCharts';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TabButtons } from 'react-kod';

const getTime = () => {
  const dtStartTime = new Date();
  dtStartTime.setHours(9);
  dtStartTime.setMinutes(0);

  const dtEndTime = new Date();
  dtEndTime.setHours(12);
  dtEndTime.setMinutes(30);
  return {
    startDateTime: dtStartTime.getTime(),
    endDateTime: dtEndTime.getTime(),
  };
};

const { startDateTime, endDateTime } = getTime();

const IndexAreaSplineChartsMobile = ({
  data = {},
  market,
}: {
  data: TIndexDataValueDate;
  market: Market;
}) => {
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);

  const [activeTab, setActiveTab] = useState<'today' | 'month' | 'year'>(
    'today'
  );
  const month = useHistoricalIndex();
  const year = useHistoricalIndex();

  const handleChangeTab = (key: string) => {
    setActiveTab(key as 'today' | 'month' | 'year');

    if (key === 'month') {
      if (!month.data?.historyData?.length)
        month.apiCall(market, Range.oneMonth);
    } else if (key === 'year') {
      if (!year.data?.historyData?.length) year.apiCall(market, Range.oneYear);
    }
  };

  const handleCustomTooltip = (
    tolltipCtx: highstock.TooltipFormatterContextObject,
    tooltipData: TDataItem[]
  ) => {
    if (!tooltipData) return '';
    let date = '';
    const dataItem = tooltipData.find((x) => x.date === tolltipCtx.x);
    if (!dataItem) return '';
    if (activeTab === 'today')
      date = toPersianDate(new Date(tolltipCtx.x as number), {
        hour: '2-digit',
        minute: '2-digit',
      })!;
    else date = dateFormat('%Y/%m/%d', tolltipCtx.x as number);
    const changeRow = `<span style="font-size:.8125rem;display:flex;justify-content:space-between;gap:0.625rem;">
          <span style="color:${conditionalColor(dataItem.percentageChange, theme)};">${thousondSeparator(dataItem.percentageChange, { suffix: '%' })}</span>
          <span style="color:${conditionalColor(dataItem.valueChange, theme)};">${thousondSeparator(dataItem.valueChange, { decimalLength: 0 })}</span>
          </span>`;
    return createTooltip(
      [
        { value: thousondSeparator(tolltipCtx.y, { decimalLength: 0 }) },
        changeRow,
      ],
      theme,
      date
    );
  };

  return (
    <div id="stock-index">
      <>
        <div>
          <ColoredLineChart
            data={
              activeTab === 'today'
                ? data?.today
                : activeTab === 'month'
                  ? month?.data?.historyData
                  : year?.data?.historyData
            }
            marketTrend={
              activeTab === 'today'
                ? data.marketTrend
                : activeTab === 'month'
                  ? month?.data?.marketTrend
                  : year?.data?.marketTrend
            }
            startDateTime={activeTab === 'today' ? startDateTime : undefined}
            endDateTime={endDateTime}
            tooltipFormatter={handleCustomTooltip}
            // lastDataItem={{
            //   changePercent: data.changePercent!,
            //   value: data.lastIndex!,
            // }}
            id={`${market}-index-${activeTab}-chart`}
            height={202}
            noData={
              activeTab === 'today'
                ? !data?.today || !data.today.length
                : activeTab === 'month'
                  ? !month?.data?.historyData ||
                    !month?.data?.historyData.length
                  : !year?.data?.historyData || !year?.data?.historyData.length
            }
            loading={
              activeTab === 'today'
                ? false
                : activeTab === 'month'
                  ? month.loading
                  : year.loading
            }
            hasLiveData={activeTab === 'today' ? true : false}
          />
        </div>
        <TabButtons
          className={styles.chartTabs}
          variant="pill"
          activeKey={activeTab}
          onChange={(k) => handleChangeTab(k)}
          tabs={[
            {
              key: 'today',
              text: <h4>{t('today')}</h4>,
            },
            {
              key: 'month',
              text: <h4>{t('oneMonthNumeric')}</h4>,
            },
            {
              key: 'year',
              text: <h4>{t('oneYearNumeric')}</h4>,
            },
          ]}
        />
      </>
    </div>
  );
};
export default IndexAreaSplineChartsMobile;
