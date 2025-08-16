import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import { TOverViewTabsData } from '../../Models';
import OverviewTabsTitle from './OverviewTabsTitle';

const CustomerPower = ({ data }: { data: TOverViewTabsData }) => {

  return (
    <div id="customerPower-overview">
      <OverviewTabsTitle
        groupId={data?.groupId}
        columnId={data?.columnId ?? null}
      />
      <ColumnChartAbsoluteValue
        id={`customerPower-overview-chart`}
        loading={false}
        height={400}
        color="var(--blue)"
        data={data?.data.map(item => ({
          label: item.symbol,
          y: item.value,
          ...item,
        })) ?? []}
      />
    </div>
  );
};

export default CustomerPower;
