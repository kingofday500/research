import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { SeriesOptionsType } from 'highcharts/highstock';
import context from 'modules/Fund/Compare/Context/CompareContext';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import RangeButtons from 'modules/Shared/Components/RangeButtons';
import useApi from 'modules/Shared/Hooks/useApi';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import FiltersContext from '../../Context/FiltersContext';
import useDateRanges from '../../Hooks/useDateRanges';
import useFindColor from '../../Hooks/useFindColor';
import useFindName from '../../Hooks/useFindName';
import useFormatForActivityDate from '../../Hooks/useFormatForActivityDate';
import { DateState } from '../../Models/ActivityStartFund';
import { CompareWithTimeline, KeyNumber, Series } from '../../Models/index';
import ActivityStartDateTimeLine from '../ActivityStartDate';
import CombineColumnChart from '../CombineColumnChart';
import Average from './Avrage';

const NavCancellationStatisticalDiff = () => {
  const [series, setSeries] = useState<Series[]>([]);
  const ctx = useContext(context);
  const { filter } = useContext(FiltersContext);
  const formattedData = useRef<KeyNumber | null>(null);
  const [dateState, setDateState] = useState<DateState>({
    date: [null, null],
    dateRange: [null, null],
  });
  const [getFunds, loading, res] = useApi<CompareWithTimeline>({
    initLoading: true,
  });
  // Calculate the average for each item
  const findName = useFindName();
  const findColor = useFindColor();
  const dateRange = useDateRanges(dateState);
  const formatDataForActivityDate = useFormatForActivityDate();
  const averages = useMemo(() => {
    let resultData: any = [];
    if (res) {
      resultData = Object.keys(res).map((key) => {
        const itemData = res[key].data.filter(
          (x) =>
            (filter.dates[0]
              ? convertFromUnixToDateTime(x[0]) >= filter.dates[0].getTime()
              : true) &&
            (dateState.date[1]
              ? convertFromUnixToDateTime(x[0]) <= dateState.date[1].getTime()
              : true)
        );
        const average =
          itemData?.reduce((sum, [_, value]) => sum + value, 0) /
          itemData?.length;
        return { name: findName(key), average: average, color: findColor(key) };
      });
    } else resultData = [];
    return resultData;
  }, [res, filter.dates]);
  useEffect(() => {
    if (!ctx?.fundsInfo.length) return;
    getFunds.get(
      `${
        apiMaskAddresses.fundCompareNavCancellationDiff
      }?${convertArrayToQueryString(ctx?.fundsInfo, 'nationalCode')}`,
      {
        cachingLifeTimeInSeconds: 600,
      }
    );
  }, [ctx?.fundsInfo]);
  useEffect(() => {
    if (!res) return;
    let chartSeries: SeriesOptionsType[] = [];
    let minDate: number | null = null;
    let maxDate: number | null = null;
    let idx = -1;
    formattedData.current = Object.keys(res).reduce((acc, nc) => {
      return {
        ...acc,
        [nc]: res[nc]?.data?.map((x) => [
          convertFromUnixToDateTime(x[0]),
          x[1],
        ]),
      };
    }, {});
    for (let fund of ctx?.fundsInfo ?? []) {
      idx++;
      let targetFund = formattedData.current?.[fund.nationalCode]!;
      let targetData: [number, number | null][] = targetFund?.map((x) => [
        x[0],
        x[1],
      ]);
      if (!targetFund) continue;
      if (targetFund.length) {
        minDate =
          minDate === null
            ? targetFund[0][0]
            : minDate < targetFund[0][0]
              ? minDate
              : targetFund[0][0];
        maxDate =
          maxDate === null
            ? targetFund[targetFund.length - 1][0]
            : maxDate < targetFund[targetFund.length - 1][0]
              ? maxDate
              : targetFund[targetFund.length - 1][0];
      }
      chartSeries.push({
        name: ReactDOMServer.renderToString(
          <ManageNameFund fundData={fund} justShowFundSymbol />
        ),
        type: 'column',
        color: 'var(--green)',
        negativeColor: 'var(--red)',
        data: targetData,
        ...(Object.keys(res).length > 1 && { yAxis: idx }),
        showInNavigator: true,
        showInLegend: true,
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
    setDateState({
      ...dateState,
      dateRange: [
        minDate ? new Date(minDate) : null,
        maxDate ? new Date(maxDate) : null,
      ],
      date: [
        minDate ? new Date(minDate) : null,
        maxDate ? new Date(maxDate) : null,
      ],
    });
  }, [loading, ctx?.fundsInfo]);
  // useEffect(() => {
  //   chartRef.current?.reflow();
  // }, []);
  return (
    <div id="nav-diff-trend" className="vertical-scroll-bar tab-body">
      <div>
        <CombineColumnChart
          loading={loading}
          series={series}
          formattedData={formattedData}
          date={dateState}
        />
      </div>
      <div className="wrapper_bottom_details">
        <RangeButtons
          range={filter.range}
          onClick={dateRange.handleChangeRange}
          ranges={dateRange.newRanges}
        />
        <Average data={averages} />
        <ActivityStartDateTimeLine items={formatDataForActivityDate(res!) ?? []} />
      </div>
    </div>
  );
};

export default NavCancellationStatisticalDiff;
