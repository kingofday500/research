import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { t } from 'i18next';
import { CompareType } from 'modules/Fund/Compare/Models';
const returnsFeatures = isFeatureConfirmed(featuresEnum.fund_compare_returns);

const fundCompareTypes: {
  title: string;
  type: string;
  img: string;
}[] = [
  {
    title: t('screenerInfo'),
    type: CompareType.screenerInfo.toString(),
    img: '/img/compare-types/screener-info.png',
  },
  ...(returnsFeatures
    ? [
        {
          title: t('returnsTrend'),
          type: CompareType.returns.toString(),
          img: '/img/compare-types/returns.png',
        },
      ]
    : []),
  {
    title: t('returns'),
    type: CompareType.operation.toString(),
    img: '/img/compare-types/operation.png',
  },
  {
    title: `${t('sharingProfit')}`,
    type: CompareType.profitSharing.toString(),
    img: '/img/compare-types/sharing-profit.png',
  },
  {
    title: t('assetComposition'),
    type: CompareType.assetComposition.toString(),
    img: '/img/compare-types/asset-composition.png',
  },
  {
    title: t('topFiveIndustriesWithMostWeight'),
    type: CompareType.topIndustries.toString(),
    img: '/img/compare-types/top-industries.png',
  },
  // {
  //     title: t("portfoCombination"),
  //     type: CompareType.portfoCombination,
  //     img: "/img/compare-types/portfo-combination.png"
  // },
  {
    title: t('finalBubble'),
    type: CompareType.bubble.toString(),
    img: '/img/compare-types/bubble.png',
  },
  {
    title: t('cancellationStatisticalNavDifference'),
    type: CompareType.cancellationStatisticalNavDifference.toString(),
    img: '/img/compare-types/nav-statistical-cancellation-diff.png',
  },

  {
    title: t('netIssuanceCancellation'),
    type: CompareType.netCashFlow.toString(),
    img: '/img/compare-types/net-cash-flow.png',
  },
  {
    title: t('netAssetValue'),
    type: CompareType.netAssetValue.toString(),
    img: '/img/compare-types/net-asset-value.png',
  },
];
export default fundCompareTypes;
