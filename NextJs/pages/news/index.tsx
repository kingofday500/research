import { apiAxios } from 'config/api';
import SSRRequestHandler from 'config/api/ssrRequestHandler';
import { featuresEnum } from 'config/isFeatureConfirmed';
import Page from 'modules/News/Components/Overview';
import NewsResponse from 'modules/News/models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import addreses from '../../config/api/addresses';
import NotFound from '../404';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';

const News = ({ res }: { res: Response<NewsResponse> }) => {
  return (
    <>
      <CustomHead
        title={res.pageProps?.pageTitle ?? ''}
        description={res.pageProps?.pageDescription ?? ''}
        canonicalUrl={res.pageProps?.pageCanonicalUrl ?? ''}
        noIndex
      />
      <HeaderWithBack />
      {!res.isSuccess || !res.data ? <NotFound /> : <Page data={res.data} />}
    </>
  );
};

export default News;
export const getServerSideProps: GetServerSideProps = async (context) => {
  return await SSRRequestHandler(context.res, {
    cache: {
      maxAge: 240,
      revalidate: 300,
    },
    callback: async () =>
      await apiAxios.get<Response<NewsResponse>>(addreses.newsOverview, {
        headers: {
          Cookie: context.req.headers.cookie,
        },
      }),
    featureName: featuresEnum.news,
  });
};
