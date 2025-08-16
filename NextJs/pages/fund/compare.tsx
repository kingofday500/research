import config from 'config';
import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { navigateTo } from 'config/routes';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import Page from 'modules/Fund/Compare/Components';
import { FundCompareBaseInfoItem } from 'modules/Fund/Compare/Models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import NotFound from 'pages/404';
import { useTranslation } from 'react-i18next';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const Compare = (props: Response<FundCompareBaseInfoItem[]>) => {
  const { t } = useTranslation();
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? t('fundsCompare')}
        description={props.pageProps?.pageDescription ?? t('fundsCompare')}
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
              name: t('investmentFunds'),
              item: `${config.outerNextServerUrl}${navigateTo.fundScreenerLanding}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: t('fundsCompare'),
            },
          ],
        }}
      />
      <HeaderWithBack />
      {!props.isSuccess || !props.data ? (
        <NotFound />
      ) : (
        <Page data={props.data} />
      )}
    </>
  );
};
export default Compare;
export const getServerSideProps: GetServerSideProps<
  Response<FundCompareBaseInfoItem[]>
> = async ({ res, query }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const apiPath = !query.nationalCode
    ? `${addresses.fundCompareBaseInfo}?nationalCode=`
    : `${addresses.fundCompareBaseInfo}?${convertArrayToQueryString(query.nationalCode, 'nationalCode')}`;
  const response = await ssrFetcher<FundCompareBaseInfoItem[]>({
    path: apiPath,
  });
  return {
    props: response.props,
  };
};
