import addresses from 'config/api/addresses';
import checkBot from 'helpers/checkBot';
import Page2 from 'modules/Fund/MutualScreener/components';
import { TFundScreenerBaseInfoResponse } from 'modules/Fund/Shared/Models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import 'intro.js/introjs.css';
import { ssrFetcher } from 'config/api/ssrFetcher';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const Screener = (props: Response<TFundScreenerBaseInfoResponse>) => {
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? ''}
        description={props.pageProps?.pageDescription ?? ''}
        canonicalUrl={props.pageProps?.pageCanonicalUrl!}
      />
      <Page2 data={props.data! as TFundScreenerBaseInfoResponse} />
    </>
  );
};
export default Screener;
export const getServerSideProps: GetServerSideProps<
  Response<TFundScreenerBaseInfoResponse>
> = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<TFundScreenerBaseInfoResponse>({
    path: addresses.fundScreenerMutualBaseInfo,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['fund', 'screener', 'fund-screener', 'mutual-screener'],
      },
    },
  });
  if (response.isOk && response.props.data) {
    response.props.data.isBot = checkBot(res.getHeaders());
  }
  return {
    props: response.props,
  };
};
