import config from 'config';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { navigateTo } from 'config/routes';
import checkBot from 'helpers/checkBot';
import Page from 'modules/MarketInfo/Components';
import {
  ObjectTabsEnum,
  TConditionalMarketType,
  TMarketInfoPage,
} from 'modules/MarketInfo/models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import { useTranslation } from 'react-i18next';
import NotFound from './404';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { ssrFetcher } from 'config/api/ssrFetcher';
import addresses from 'config/api/addresses';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const MarketInfo = (props: Response<TMarketInfoPage>) => {
  const { t } = useTranslation();
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? ''}
        description={props.pageProps?.pageDescription ?? ''}
        canonicalUrl={props.pageProps?.pageCanonicalUrl!}
        breadcrumbJsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: t('home'),
              item: `${config.outerNextServerUrl}${navigateTo.home}`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: t('marketOverview'),
              item: `${config.outerNextServerUrl}${navigateTo.marketOverview}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: t('marketInfo'),
            },
          ],
        }}
      />
      <HeaderWithBack title={t('marketInfo')} />
      {!props.isSuccess || !props.data ? (
        <NotFound />
      ) : (
        <ContextProvider>
          <Page ssrData={props.data} />
        </ContextProvider>
      )}
    </>
  );
};

export default MarketInfo;
export const getServerSideProps: GetServerSideProps<
  Response<TMarketInfoPage>
> = async (context) => {
  let tabAddress: string;
  switch (context.query?.object) {
    case ObjectTabsEnum.stocks:
      tabAddress = addresses.marketInstrumentInfo;
      break;
    case ObjectTabsEnum.fund:
      tabAddress = addresses.marketFundInfo;
      break;
    case ObjectTabsEnum.industry:
      tabAddress = isFeatureConfirmed(featuresEnum.market_info_industry)
        ? addresses.marketIndustryInfo
        : addresses.marketInstrumentInfo;
      break;
    case ObjectTabsEnum.option:
      tabAddress = isFeatureConfirmed(featuresEnum.market_info_options)
        ? addresses.marketOptionInfo
        : addresses.marketInstrumentInfo;
      break;
    default:
      tabAddress = addresses.marketInstrumentInfo;
      break;
  }
  context.res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<TConditionalMarketType>({
    path: tabAddress,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['market', 'market-info'],
      },
    },
  });
  return {
    notFound: response.notFound,
    props: {
      ...response.props,
      data: {
        isBot: checkBot(context.res.getHeaders()),
        items: response.props?.data ?? [],
      },
    },
  };
};
