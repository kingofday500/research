import config from 'config';
import { apiAxios } from 'config/api';
import { apiMaskAddresses } from 'config/api/addresses';
import SSRRequestHandler from 'config/api/ssrRequestHandler';
import { featuresEnum } from 'config/isFeatureConfirmed';
import { navigateTo } from 'config/routes';
import { convertToQueryString } from 'helpers/utils/queryString';
import Page from 'modules/Analysis/Components/Archive';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { Response } from 'modules/Shared/Models';
import { TArchiveBaseInfo } from 'modules/Shared/Models/Posts';
import { GetServerSideProps } from 'next';
import NotFound from 'pages/404';
import { useTranslation } from 'react-i18next';
const THERE_IS_AT_LEAST_ONE_VALUE = 1;

const AnalysisArchive = ({ res }: { res: Response<TArchiveBaseInfo> }) => {
  const { t } = useTranslation();
  const preloadCategoryData = res?.data?.categories.find((item) =>
    item.subCategories.map(
      (subCat) => subCat.posts.length > THERE_IS_AT_LEAST_ONE_VALUE
    )
  );
  return (
    <>
      <CustomHead
        title={res.pageProps?.pageTitle!}
        description={res.pageProps?.pageDescription!}
        canonicalUrl={res.pageProps?.pageCanonicalUrl!}
        noIndex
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
              name: t('analyticalBulletins'),
              item: `${config.outerNextServerUrl}${navigateTo.analysis}`,
            },

            {
              '@type': 'ListItem',
              position: 3,
              name: preloadCategoryData?.name,
            },
          ],
        }}
      />
      <HeaderWithBack />
      {!res.isSuccess || !res.data ? <NotFound /> : <Page data={res.data} />}
    </>
  );
};

export default AnalysisArchive;
export const getServerSideProps: GetServerSideProps = async (context) => {
  return await SSRRequestHandler(context.res, {
    // cache: {
    //   maxAge: 240,
    //   revalidate: 300,
    // },
    callback: async () =>
      await apiAxios.get<Response<TArchiveBaseInfo>>(
        `${apiMaskAddresses.analysisArchiveBaseInfo}${convertToQueryString(context.query)}`,
        {
          headers: {
            Cookie: context.req.headers.cookie,
          },
        }
      ),
    featureName: featuresEnum.analysis,
  });
};
