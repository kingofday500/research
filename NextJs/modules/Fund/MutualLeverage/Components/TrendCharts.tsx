import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { convertToDateTime } from 'helpers/utils/date';
import Context from 'modules/Fund/MutualLeverage/Context';
import { ITrends } from 'modules/Fund/Shared/Models';
import { default as SharedTrends } from 'modules/Shared/Components/Trends';
import { ITab } from 'modules/Shared/Models/Trends';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import AssetProcess from '../../Shared/Components/Trends/AssetProcess';
import LeverageNormalInvestorsCountTrend from '../../Shared/Components/Trends/LeverageNormalInvestorsCountTrend';
import LeverageRatioTrend from '../../Shared/Components/Trends/LeverageRatioTrend';
import NetAssetValue from '../../Shared/Components/Trends/NetAssetValue';
import NetIssuanceCancellation from '../../Shared/Components/Trends/NetIssuanceCancellation';
import PriceTrend from '../../Shared/Components/Trends/PriceTrend';
import ProfitSharing from '../../Shared/Components/Trends/ProfitSharing';
import ReturnsTrend from '../../Shared/Components/Trends/ReturnsTrend';
const TrendCharts = (props: ITrends) => {
  const { t } = useTranslation();
  const { nationalCode } = useContext(Context) ?? {};
  const tabs = useMemo(() => {
    let result: ITab[] = [];
    if (isFeatureConfirmed(featuresEnum.fund_details_retruns_trend))
      result.push({
        title: t('returns'),
        content: (
          <ReturnsTrend
            tabKey="returns-trend"
            isETF={true}
            isSahami={props.isSahami}
            nationalCode={nationalCode!}
          />
        ),
        key: 'returns-trend',
      });
    result.push({
      title: t('aPrice'),
      content: (
        <PriceTrend
          tabKey="price-trend"
          isETF={false}
          nationalCode={nationalCode!}
        />
      ),
      key: 'price-trend',
    });
    result.push({
      title: t('netAssetValue'),
      content: (
        <NetAssetValue
          tabKey="net-asset-value-trend"
          nationalCode={nationalCode!}
        />
      ),
      key: 'net-asset-value-trend',
    });

    result.push({
      title: t('netIssuanceCancellation'),
      content: (
        <NetIssuanceCancellation
          tabKey="cash-flow-trend"
          nationalCode={nationalCode!}
        />
      ),
      key: 'cash-flow-trend',
    });
    if (props.isProfitSharingAtAll) {
      result.push({
        title: t('profitSharing'),
        content: (
          <ProfitSharing
            tabKey="profit-sharing-trend"
            isDaramadSabet={props.isDaramadSabet}
            nationalCode={nationalCode!}
          />
        ),
        key: 'profit-sharing-trend',
      });
    }
    result.push({
      title: t('numberOfInvestors'),
      content: (
        <LeverageNormalInvestorsCountTrend
          tabKey="number-of-inventors-trend"
          nationalCode={nationalCode!}
        />
      ),
      key: 'number-of-inventors-trend',
    });
    result.push({
      title: t('leverageFactor'),
      content: (
        <LeverageRatioTrend
          tabKey="leverage-factor-trend"
          nationalCode={nationalCode!}
        />
      ),
      key: 'leverage-factor-trend',
    });
    result.push({
      title: t('assetComposition'),
      content: <AssetProcess tabKey="asset-composition-trend" nationalCode={nationalCode!}/>,
      key: 'asset-composition-trend',
    });

    return result;
  }, []);
  return (
    <SharedTrends
      tabs={tabs}
      lastDate={convertToDateTime(props.lastTrendDate)?.getTime()!}
      startDate={convertToDateTime(props.activityStartDate)?.getTime()!}
    />
  );
};
export default TrendCharts;
