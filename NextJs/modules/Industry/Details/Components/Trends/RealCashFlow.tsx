import AggregateOrDailyColumnChart from 'modules/Shared/Components/Charts/AggregateOrDailyColumnChart';
import { useCallback, useContext, useMemo } from 'react';
import TrendsContext from 'modules/Shared/Context/Trends';
import useRealCashFlowTrend from 'modules/Industry/Details/Hooks/useRealCashFlowTrend';
import { StockChart } from 'highcharts';
import { ChartRangeType } from 'modules/Shared/Models';

const RealCashFlow = ({ tabKey,id }: { tabKey: string;id: string }) => {
  const [loading, data] = useRealCashFlowTrend(id);
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const afterSetExtremes = (x: any) => {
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
  };
  const onChartReady = useCallback(
    (chart: StockChart) => {
      setTabInfo(tabKey, {
        chart,
        minDate: data![0]?.date,
        maxDate: data![data!.length - 1]?.date,
      });
    },
    [data]
  );
  return (
    <AggregateOrDailyColumnChart
      data={data}
      chartId={chartId}
      height={351}
      loading={loading}
      afterSetExtremes={afterSetExtremes}
      min={
        filter.range === ChartRangeType.All && data?.length
          ? data[0].date
          : filter.dates[0]!.getTime()
      }
      max={
        filter.range === ChartRangeType.All && data?.length
          ? data[data.length - 1].date
          : filter.dates[1]!.getTime()
      }
      onChartReady={onChartReady}
    />
  );
};
export default RealCashFlow;
