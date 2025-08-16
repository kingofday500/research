import { convertToDateTime } from 'helpers/utils/date';
import Context from 'modules/Fund/EtfLeverage/Context';
import { default as SharedTrends } from 'modules/Shared/Components/Trends';
import { ITab } from 'modules/Shared/Models/Trends';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import NetAssetValueStackbar from '../../Shared/Components/Trends/NetAssetValue';
import NetIssuanceCancellation from '../../Shared/Components/Trends/NetIssuanceCancellation';
const ParentTrendCharts = (props: {
  lastTrendDate: string | undefined;
  activityStartDate: string | undefined;
}) => {
  const { t } = useTranslation();
  const { nationalCode } = useContext(Context) ?? {};
  const tabs = useMemo(() => {
    let result: ITab[] = [];

    result.push({
      title: t('netAssetValue'),
      content: (
        <NetAssetValueStackbar
          tabKey="net-asset-value-stackbar"
          nationalCode={nationalCode!}
        />
      ),
      key: 'net-asset-value-stackbar',
    });

    result.push({
      title: t('netIssuanceCancellation'),
      content: (
        <NetIssuanceCancellation
          tabKey="cash-flow-trend-parent"
          nationalCode={nationalCode!}
        />
      ),
      key: 'cash-flow-trend-parent',
    });

    return result;
  }, []);
  return (
    <SharedTrends
      keyActiveTrend="parentTrend"
      tabs={tabs}
      lastDate={convertToDateTime(props.lastTrendDate ?? '')?.getTime()!}
      startDate={convertToDateTime(props.activityStartDate ?? '')?.getTime()!}
    />
  );
};
export default ParentTrendCharts;
