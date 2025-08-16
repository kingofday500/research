import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs } from 'react-kod';
//import TodayInfo from "./TodayInfo";
import { conditionalColor } from 'helpers/utils/color';
import { toPersianDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import highstock, { dateFormat } from 'highcharts/highstock';
import sharedContext from 'modules/Shared/Context';
import useHistoricalIndex from '../Hooks/useHistoricalIndex';
import {
  Market,
  Range,
  TIndexDataValueDate,
} from '../Models/IndexAreaSplineCharts';
import ColoredLineChart, { TDataItem } from './Charts/ColoredAreaSplineChart';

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

const IndexAreaSplineCharts = ({
  data,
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
      if (!month?.data?.historyData.length)
        month.apiCall(market, Range.oneMonth);
    } else if (key === 'year') {
      if (!year?.data?.historyData.length) year.apiCall(market, Range.oneYear);
    }
  };
  const handleCustomTooltip = (
    tooltipCtx: highstock.TooltipFormatterContextObject,
    data: TDataItem[]
  ) => {
    if (!data) return '';
    let date = '';
    let dataItem = data.find((x) => x.date === tooltipCtx.x);
    if (!dataItem) return '';
    if (activeTab === 'today')
      date = toPersianDate(new Date(tooltipCtx.x as number), {
        hour: '2-digit',
        minute: '2-digit',
      })!;
    else date = dateFormat('%Y/%m/%d', tooltipCtx.x as number);
    const changeRow = `<span style="font-size:.8125rem;display:flex;justify-content:space-between;gap:0.625rem;">
          <span style="color:${conditionalColor(dataItem.percentageChange, theme)};">${thousondSeparator(dataItem.percentageChange, { suffix: '%' })}</span>
          <span style="color:${conditionalColor(dataItem.valueChange, theme)};">${thousondSeparator(dataItem.valueChange, { decimalLength: 0 })}</span>
          </span>`;
    return createTooltip(
      [
        { value: thousondSeparator(tooltipCtx.y, { decimalLength: 0 }) },
        changeRow,
      ],
      theme,
      date
    );
  };
  return (
    <div id="stock-index">
      <Tabs
        variant="pill"
        onChange={(k) => handleChangeTab(k)}
        activeTab={activeTab}
      >
        <Tab key="today" tabKey="today" title={t('today')}>
          <ColoredLineChart
            data={data.today}
            startDateTime={startDateTime}
            endDateTime={endDateTime}
            tooltipFormatter={handleCustomTooltip}
            marketTrend={data.marketTrend}
            id={`${market}-index-today-chart-mobile`}
            height={202}
            noData={!data?.today || !data.today.length}
            loading={false}
            hasLiveData={true}
          />
        </Tab>
        <Tab key="month" tabKey="month" title={t('oneMonthNumeric')}>
          <ColoredLineChart
            data={month.data?.historyData}
            marketTrend={month.data?.marketTrend}
            // endDateTime={endDateTime}
            tooltipFormatter={handleCustomTooltip}
            id={`${market}-index-month-chart-mobile`}
            height={202}
            noData={!month.data || !month.data?.historyData.length}
            loading={month.loading}
            hasLiveData={false}
          />
        </Tab>
        <Tab key="year" tabKey="year" title={t('oneYearNumeric')}>
          <ColoredLineChart
            data={year.data?.historyData}
            marketTrend={year.data?.marketTrend}
            tooltipFormatter={handleCustomTooltip}
            id={`${market}-index-year-chart-mobile`}
            height={202}
            noData={!year.data || !year.data?.historyData?.length}
            loading={year.loading}
            hasLiveData={false}
          />
        </Tab>
      </Tabs>
    </div>
  );
};
export default IndexAreaSplineCharts;
