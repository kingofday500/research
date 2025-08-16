import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import checkBot from 'helpers/checkBot';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response } from 'modules/Shared/Models';
import Page from 'modules/Stock/Screener/Components';
import { StockScreenerBaseInfo } from 'modules/Stock/Screener/Models';
import { GetServerSideProps } from 'next';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const Screener = (props: Response<StockScreenerBaseInfo>) => {
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? ''}
        description={props.pageProps?.pageDescription ?? ''}
        canonicalUrl={props.pageProps?.pageCanonicalUrl!}
      />
      <Page data={props.data!} />
    </>
  );
};
export default Screener;
export const getServerSideProps: GetServerSideProps<
  Response<StockScreenerBaseInfo>
> = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<StockScreenerBaseInfo>({
    path: addresses.stockScreenerBaseInfo,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['stock', 'symbol', 'stock-screener'],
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
