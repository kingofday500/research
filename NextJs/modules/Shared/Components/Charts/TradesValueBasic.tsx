import { StockChart } from 'highcharts';
import CombinationColumnLineChart from 'modules/Shared/Components/Charts/CombinationColumnLineChart';
import TrendsContext from 'modules/Shared/Context/Trends';
import { TCombinationColumnLineChart } from 'modules/Shared/Models/Chart';
import { useCallback, useContext, useMemo } from 'react';

export interface ITradesValueBasicProps { tabKey: string, data: TCombinationColumnLineChart | null, loading: boolean, }

const TradesValueBasic = ({ tabKey, data, loading }: ITradesValueBasicProps) => {
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  let min = filter.dates[0]?.getTime();
  let max = filter.dates[1]?.getTime();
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
          dates: [
            x.min ? new Date(x.min) : null,
            x.max ? new Date(x.max) : null,
          ],
          updating: false,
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
    <CombinationColumnLineChart
      chartId={chartId}
      data={data}
      loading={loading}
      height={382}
      afterSetExtremes={afterSetExtremes}
      min={min}
      max={max}
      onChartReady={onChartReady}
    />
  );
};

export default TradesValueBasic;
