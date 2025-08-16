import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { waitForElement } from 'helpers/utils/waitForElement';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { Response } from 'modules/Shared/Models';
import Page from 'modules/Tools/TechnicalAnalysis/Components';
import { GetServerSideProps } from 'next';
import NotFound from 'pages/404';
import styles from 'public/styles/app/tools/technical-analysis.module.scss';
import { useEffect, useState } from 'react';
import { Spinner } from 'react-kod';
const REVALIDATE_IN_SECONDS = 360;
const STALE_IN_SECONDS = 30;
const TradingView = (props: Response<{}>) => {
  const [isScriptLoaded, setScriptLoaded] = useState(false);
  const enable = async () => {
    try {
      await waitForElement('#tv-script', 10000);
      setScriptLoaded(true);
    } catch (err) {}
  };
  useEffect(() => {
    enable();
  }, []);
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? ''}
        description={props.pageProps?.pageDescription ?? ''}
        canonicalUrl={props.pageProps?.pageCanonicalUrl ?? ''}
      >
        <script
          id="tv-script"
          async
          src="/static/datafeeds/udf/dist/bundle.js"
          // nonce={nonce}
        ></script>
      </CustomHead>
      <HeaderWithBack />
      {!isScriptLoaded ? (
        <div className="page center" id={styles.beforeLoading}>
          <Spinner />
        </div>
      ) : !props.isSuccess ? (
        <NotFound />
      ) : (
        <Page />
      )}
    </>
  );
};
export default TradingView;
export const getServerSideProps: GetServerSideProps<Response<{}>> = async ({
  res,
}) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<{}>({
    path: addresses.tradingviewBaseInfo,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['tools', 'trading-view'],
      },
    },
  });
  return {
    props: response.props,
  };
};
