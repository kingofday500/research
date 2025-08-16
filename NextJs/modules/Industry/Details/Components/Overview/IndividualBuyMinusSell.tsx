import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import { TManipulateStockHolder } from 'modules/Shared/Models/Chart';
import { useMemo } from "react";
import { TOverViewTabsData } from '../../Models';
import OverviewTabsTitle from './OverviewTabsTitle';

const IndividualBuyMinusSell = ({ data }: { data: TOverViewTabsData }) => {
  const manipulateData: TManipulateStockHolder[] | undefined = useMemo(() => {
    return data?.data.map(item => ({
      label: item.symbol,
      pageUrl: item.pageUrl,
      y: item.value,
      tradeCapital: item.tradeCapital,
      tradeQuantity: item.tradeQuantity,
    })) ?? []
  }, [data?.data])
  return (
    <div id="individualBuyMinusSell-overview">
      <OverviewTabsTitle
        groupId={data?.groupId}
        columnId={data?.columnId ?? null}
      />
      <ColumnChartAbsoluteValue
        id={`individualBuyMinusSell-overview-chart`}
        loading={false}
        height={400}
        color="var(--green)"
        data={manipulateData}
      />
    </div>
  );
};

export default IndividualBuyMinusSell;
