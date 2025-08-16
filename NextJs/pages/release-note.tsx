import { GetServerSideProps } from 'next';
import addresses from 'config/api/addresses';
import ReleaseNoteResponse from 'modules/ReleaseNote/models';
import { Response } from 'modules/Shared/Models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import Page from '../modules/ReleaseNote/Components';
import NotFound from './404';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { ssrFetcher } from 'config/api/ssrFetcher';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const ReleaseNote = (props: Response<ReleaseNoteResponse>) => {
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle!}
        description={props.pageProps?.pageDescription!}
        canonicalUrl={props.pageProps?.pageCanonicalUrl!}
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

export default ReleaseNote;

export const getServerSideProps: GetServerSideProps<
  Response<ReleaseNoteResponse>
> = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<ReleaseNoteResponse>({
    path: addresses.releaseNoteList,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['note', 'release-note'],
      },
    },
  });
  return {
    props: response.props,
  };
};
