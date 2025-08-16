import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import Beginner from 'modules/Fund/Beginner/Components';
import BeginnerResponse from 'modules/Fund/Beginner/models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import NotFound from 'pages/404';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const BeginnerPage = (props: Response<BeginnerResponse>) => {
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? ''}
        description={props.pageProps?.pageDescription ?? ''}
        canonicalUrl={props.pageProps?.pageCanonicalUrl ?? ''}
      />
      <HeaderWithBack />
      {!props.isSuccess || !props.data ? (
        <NotFound />
      ) : (
        <Beginner data={props.data} />
      )}
    </>
  );
};
export default BeginnerPage;
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<BeginnerResponse>({
    path: addresses.fundScreenerBeginner,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['fund', 'fund-beginner'],
      },
    },
  });
  return {
    props: response.props,
  };
};
