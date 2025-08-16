import { formatNumber } from 'helpers/utils/string';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import { useTranslation } from 'react-i18next';
import { TOverViewTabsData } from '../../Models';
import OverviewTabsTitle from './OverviewTabsTitle';
import { TManipulateStockHolder } from 'modules/Shared/Models/Chart';
import { useMemo } from "react";

const SuspiciousValue = ({ data }: { data: TOverViewTabsData }) => {
  const manipulateData: TManipulateStockHolder[] | undefined = useMemo(() => {
    return data?.data.map(item => ({
      label: item.symbol,
      pageUrl: item.pageUrl,
      y: item.value,
      tradeCapital: item.tradeCapital,
      tradeQuantity: item.tradeQuantity,
    })) ?? []
  }, [data?.data])
  const { t } = useTranslation();

  const customTooltip = (data: any) => {
    return ` 
    <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(data.tradeQuantity ?? 0, {
      prefix: '',
    })}
    </span>
    <span>${t('volumeDay')}</span>
    </div>
    <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(data.volumeAvg30Days ?? 0, {
      prefix: '',
    })}
    </span>
    <span>${t('averageVolumeMonth')}</span>
    </div>
    `;
  };

  return (
    <div id="suspiciousValue-overview">
      <OverviewTabsTitle
        groupId={data?.groupId}
        columnId={data?.columnId ?? null}
      />
      <ColumnChartAbsoluteValue
        id={`suspiciousValue-overview-chart`}
        loading={false}
        height={400}
        color="var(--blue)"
        customTooltip={customTooltip}
        data={manipulateData}
        visibleDataLabels
        yAxisLabelVisible={false}
      />
    </div>
  );
};

export default SuspiciousValue;
