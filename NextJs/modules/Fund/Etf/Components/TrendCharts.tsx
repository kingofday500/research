import infoDescription from 'config/api/realData/tooltipInfo.json';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { convertToDateTime } from 'helpers/utils/date';
import { ITrends } from 'modules/Fund/Shared/Models';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import {
  ISharedTrendsRef,
  default as SharedTrends,
} from 'modules/Shared/Components/Trends';
import { ITab } from 'modules/Shared/Models/Trends';
import {
  forwardRef,
  useContext,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Tooltip } from 'react-kod';
import AssetProcess from '../../Shared/Components/Trends/AssetProcess';
import BubblePriceTrend from '../../Shared/Components/Trends/BubblePriceTrend';
import NavCancellationStatisticalDiff from '../../Shared/Components/Trends/NavCancellationStatisticalDiff';
import NetAssetValue from '../../Shared/Components/Trends/NetAssetValue';
import NetIssuanceCancellation from '../../Shared/Components/Trends/NetIssuanceCancellation';
import PriceTrend from '../../Shared/Components/Trends/PriceTrend';
import ProfitSharing from '../../Shared/Components/Trends/ProfitSharing';
import RealCashFlow from '../../Shared/Components/Trends/RealCashFlow';
import ReturnsTrend from '../../Shared/Components/Trends/ReturnsTrend';
import TradesValue from '../../Shared/Components/Trends/TradesValue';
import Context from 'modules/Fund/Shared/Context/EtfDetailsContext';

type TProps = ITrends & {
  activeTrendTab?: string;
  onTabChange?: (tab: string) => void;
};

const TrendCharts = forwardRef<ISharedTrendsRef, TProps>((props, ref) => {
  const trendsRef = useRef<ISharedTrendsRef>(null);
  const { nationalCode } = useContext(Context) ?? {};
  useImperativeHandle(ref, () => ({
    handleChangeRange: trendsRef.current?.handleChangeRange,
  }));

  const { t } = useTranslation();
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
      title: t('tradesValue'),
      content: (
        <TradesValue tabKey="trades-value-trend" nationalCode={nationalCode!} />
      ),
      key: 'trades-value-trend',
    });

    result.push({
      title: t('aPrice'),
      content: <PriceTrend tabKey="price-trend" isETF={true} nationalCode={nationalCode!}/>,
      key: 'price-trend',
    });
    result.push({
      title: (
        <>
          {t('realCashFlow')}
          <Tooltip title={infoDescription.realCashFlow}>
            <InfoIcon size={16} style={{ fontSize: 14, marginLeft: 4 }} />
          </Tooltip>
        </>
      ),
      content: <RealCashFlow tabKey="real-cashflow-trend" id={nationalCode!}/>,
      key: 'real-cashflow-trend',
    });
    result.push({
      title: t('cancellationStatisticalNavDifference'),
      content: <NavCancellationStatisticalDiff tabKey="nav-diff-trend"  nationalCode={nationalCode!}/>,
      key: 'nav-diff-trend',
    });
    result.push({
      title: t('finalBubble'),
      content: <BubblePriceTrend tabKey="bubble-price-trend" nationalCode={nationalCode!}/>,
      key: 'bubble-price-trend',
    });
    result.push({
      title: t('netAssetValue'),
      content: <NetAssetValue tabKey="net-asset-value-trend" nationalCode={nationalCode!} />,
      key: 'net-asset-value-trend',
    });
    result.push({
      title: t('netIssuanceCancellation'),
      content: <NetIssuanceCancellation tabKey="cash-flow-trend" nationalCode={nationalCode!}/>,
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
      title: t('assetComposition'),
      content: <AssetProcess tabKey="asset-composition-trend" nationalCode={nationalCode!}/>,
      key: 'asset-composition-trend',
    });

    return result;
  }, []);
  return (
    <SharedTrends
      ref={trendsRef}
      tabs={tabs}
      activeTab={props.activeTrendTab}
      onTabChange={props.onTabChange}
      lastDate={convertToDateTime(props.lastTrendDate)?.getTime()!}
      startDate={convertToDateTime(props.activityStartDate)?.getTime()!}
    />
  );
});
export default TrendCharts;
