import addresses from 'config/api/addresses';
import MarketMapData from 'config/api/realData/marketMap.json';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { Response } from 'modules/Shared/Models';
import Page from 'modules/Tools/MarketMap/Components';
import MarketMapResponse, {
  MarketMapBaseInfo,
} from 'modules/Tools/MarketMap/model';
import { GetServerSideProps } from 'next';
import { useTranslation } from 'react-i18next';
import NotFound from '../404';
import { ssrFetcher } from 'config/api/ssrFetcher';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const MarketMap = (props: Response<MarketMapResponse>) => {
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
  Response<MarketMapResponse>
> = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<MarketMapBaseInfo>({
    path: addresses.marketMapBaseInfo,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['tools', 'market-overview'],
      },
    },
  });
  if (response.isOk && response.props.data) {
    return {
      props: {
        ...response.props,
        data: {
          ...MarketMapData,
          bubble: {
            ...MarketMapData.bubble,
            //legends: response.props.data?.bubbleLegends ?? [],
          },
          //showCaseOptions: MarketMapData.showCaseOptions.map((opt) =>
          //   opt.key === Last_Price_Change_Percent_Show_Case
          //     ? {
          //         ...opt,
          //         legends: response.props.data?.legends,
          //       }
          //     : opt
          // ) as ShowCaseOption[],
          title: response.props.pageProps?.pageTitle!,
        } as MarketMapResponse,
      },
    };
  }
  return {
    props: {
      ...response.props,
      data: {
        ...MarketMapData,
        bubble: {
          ...MarketMapData.bubble,
          legends: [],
        },
        showCaseOptions: [],
        title: response.props.pageProps?.pageTitle!,
      } as MarketMapResponse,
    },
  };
};
