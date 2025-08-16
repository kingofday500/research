import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import { TManipulateStockHolder } from 'modules/Shared/Models/Chart';
import { useMemo } from "react";
import { TOverViewTabsData } from '../../Models';
import OverviewTabsTitle from './OverviewTabsTitle';

const TradeCapita = ({ data }: { data: TOverViewTabsData }) => {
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
    <div id="tradeCapita-overview">
      <OverviewTabsTitle
        groupId={data?.groupId}
        columnId={data?.columnId ?? null}
      />

      <ColumnChartPositiveAndNegativeValue
        id={`tradeCapita-overview-chart`}
        loading={false}
        height={400}
        data={manipulateData}
      />
    </div>
  );
};

export default TradeCapita;
