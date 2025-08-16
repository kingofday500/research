import addresses from 'config/api/addresses';
import MarketMapData from 'config/api/realData/optionMarketMap.json';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { Response } from 'modules/Shared/Models';
import Page from 'modules/Option/MarketMap/Components';
import { GetServerSideProps } from 'next';
import { useTranslation } from 'react-i18next';
import NotFound from '../404';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { TBaseInfo, TBaseInfoResponse } from 'modules/Option/MarketMap/Models';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const MarketMap = (props: Response<TBaseInfo>) => {
  const { t } = useTranslation();
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? ''}
        description={props.pageProps?.pageDescription ?? ''}
        canonicalUrl={props.pageProps?.pageCanonicalUrl ?? ''}
      />
      <HeaderWithBack title={t('marketMap')} />
      {!props.isSuccess || !props.data ? (
        <NotFound />
      ) : (
        <Page data={props.data} />
      )}
    </>
  );
};

export default MarketMap;
export const getServerSideProps: GetServerSideProps<
  Response<TBaseInfoResponse>
> = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<TBaseInfoResponse>({
    path: addresses.optionMarketMapBaseInfo,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['tools', 'market-overview'],
      },
    },
  });
  if (response.isOk) {
    return {
      props: {
        ...response.props,
        data: {
          ...MarketMapData,
          // bubble: {
          //   ...MarketMapData.bubble,
          //   legends: response.props.data?.bubbleLegends ?? [],
          // },
          title: response.props.pageProps?.pageTitle!,
        } as TBaseInfo,
      },
    };
  }
  return {
    props: {
      ...response.props,
      data: {
        ...MarketMapData,
        // bubble: {
        //   ...MarketMapData.bubble,
        //   legends: [],
        // },
        //showCaseOptions: [],
        title: response.props.pageProps?.pageTitle!,
      } as TBaseInfo,
    },
    notFound:
      !isFeatureConfirmed(featuresEnum.option_screener) || response.notFound,
  };
};
