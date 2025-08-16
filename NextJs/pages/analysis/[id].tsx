import config from 'config';
import { apiAxios } from 'config/api';
import SSRRequestHandler from 'config/api/ssrRequestHandler';
import { featuresEnum } from 'config/isFeatureConfirmed';
import { navigateTo } from 'config/routes';
import Page from 'modules/Analysis/Components/Details';
import { AnalysisDetailsResponse } from 'modules/Analysis/models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import { useTranslation } from 'react-i18next';
import addresses from '../../config/api/addresses';
import NotFound from '../404';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';

const AnalysisDetails = ({
  res,
}: {
  res: Response<AnalysisDetailsResponse>;
  name: string;
}) => {
  const { t } = useTranslation();

  return (
    <>
      <CustomHead
        title={res.pageProps?.pageTitle ?? ''}
        description={res.pageProps?.pageDescription ?? ''}
        canonicalUrl={res.pageProps?.pageCanonicalUrl ?? ''}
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
              position: 2,
              name: res?.data?.content.title,
            },
          ],
        }}
      />
      <HeaderWithBack />
      {!res.isSuccess || !res.data ? <NotFound /> : <Page data={res.data} />}
    </>
  );
};

export default AnalysisDetails;
export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = context.params?.id;
  return await SSRRequestHandler(context.res, {
    callback: async () =>
      await apiAxios.get<Response<AnalysisDetailsResponse>>(
        `${addresses.analysisDetails}?id=${id}`,
        {
          headers: {
            Cookie: context.req.headers.cookie,
          },
        }
      ),
    featureName: featuresEnum.analysis,
  });
};
