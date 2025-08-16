import config from 'config';
import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { navigateTo } from 'config/routes';
import { convertToRealId } from 'helpers/utils/queryString';
import Gone from 'modules/Gone';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { SSRWrapper } from 'modules/Shared/Components/SSRWrapper';
import { Response } from 'modules/Shared/Models';
import Page from 'modules/Stock/Details/Components/index';
import StockBaseInfoResponse from 'modules/Stock/Details/Models';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useTranslation } from 'react-i18next';

const REMOVED_PERMANENTLY_STATUS = 410;
const NOT_FOUND_STATUS = 404;
const REVALIDATE_IN_SECONDS = 30;

type TStockProps = {
  isOk: boolean;
  res: Response<StockBaseInfoResponse> | null;
  statusCode?: number;
};
const SingleStock = ({ res, statusCode, isOk }: TStockProps) => {
  const { t } = useTranslation();
  if (statusCode === REMOVED_PERMANENTLY_STATUS) return <Gone />;
  return (
    <SSRWrapper statusCode={statusCode} isOk={isOk}>
      <CustomHead
        title={res?.pageProps?.pageTitle ?? ''}
        description={res?.pageProps?.pageDescription ?? ''}
        canonicalUrl={res?.pageProps?.pageCanonicalUrl ?? ''}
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
              name: t('stockScreener'),
              item: `${config.outerNextServerUrl}${navigateTo.stockScreener}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: res?.data?.symbol,
            },
          ],
        }}
      />
      <HeaderWithBack />
      {!!res?.data && <Page key={res?.data.instrumentIsin} data={res?.data} />}
    </SSRWrapper>
  );
};
export default SingleStock;

export const getStaticPaths: GetStaticPaths = async () => {
  return { paths: [], fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps<
  TStockProps,
  { isin: string }
> = async (context) => {
  const isin = context.params?.isin;
  const response = await ssrFetcher<StockBaseInfoResponse>({
    path: `${addresses.stockDetailsBaseInfo}?isin=${convertToRealId(isin as string)}`,
  });
  return {
    props: {
      isOk: response.isOk,
      res: response.props,
      statusCode: response.statusCode,
    },
    revalidate: REVALIDATE_IN_SECONDS,
    notFound: response.statusCode === NOT_FOUND_STATUS,
  };
};
