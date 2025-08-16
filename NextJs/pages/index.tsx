import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import Home from 'modules/Home2/Components';
import { THomeResponse } from 'modules/Home2/Models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const HomePage = (props: Response<THomeResponse>) => {
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? ''}
        description={props.pageProps?.pageDescription ?? ''}
        canonicalUrl={props.pageProps?.pageCanonicalUrl!}
      >
        <link rel="preload" as="image" href="/img/pattern-cube.avif" />
      </CustomHead>
      <Home data={props.data!} />
    </>
  );
};
export default HomePage;
export const getServerSideProps: GetServerSideProps<
  Response<THomeResponse>
> = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<THomeResponse>({
    path: addresses.landingBaseInfo2,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['landing'],
      },
    },
  });
  return {
    props: response.props,
    notFound: response.notFound,
  };
};
