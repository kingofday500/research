import { formatNumber } from 'helpers/utils/string';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import { TManipulateStockHolder } from 'modules/Shared/Models/Chart';
import { useMemo } from "react";
import { useTranslation } from 'react-i18next';
import { TOverViewTabsData } from '../../Models';
import OverviewTabsTitle from './OverviewTabsTitle';

const OwnershipChange = ({ data }: { data: TOverViewTabsData }) => {
  const { t } = useTranslation();
  const manipulateData: TManipulateStockHolder[] | undefined = useMemo(() => {
    return data?.data.map(item => ({
      label: item.symbol,
      pageUrl: item.pageUrl,
      y: item.value,
      tradeCapital: item.tradeCapital,
      tradeQuantity: item.tradeQuantity,
    })) ?? []
  }, [data?.data])
  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(value ?? 0, {
      prefix: '',
    })}%
    </span>
    <span>${t('transferOfOwnership')}</span>
    </div>
    <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(data.tradeQuantity ?? 0, {
      prefix: '',
    })}
    </span>
    <span>${t('volume')}</span>
    </div>
    <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(data.tradeCapital ?? 0, {
      prefix: '',
    })}
    </span>
    <span>${t('value')}</span>
    </div>
    `;
  };

  return (
    <div id="ownershipChange-overview">
      <OverviewTabsTitle
        groupId={data?.groupId}
        columnId={data?.columnId ?? null}
      />
      <ColumnChartAbsoluteValue
        customTooltip={customTooltip}
        id={`ownershipChange-overview-chart`}
        loading={false}
        height={400}
        color="var(--blue)"
        data={manipulateData}
        isPercentageValue
      />
      asdasd
    </div>
  );
};

export default OwnershipChange;
