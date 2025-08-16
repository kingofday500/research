import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import checkBot from 'helpers/checkBot';
import Page from 'modules/Fund/EtfScreener/components';
import { TFundScreenerBaseInfoResponse } from 'modules/Fund/Shared/Models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import { useTranslation } from 'react-i18next';
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
const EtfScreener = (props: Response<TFundScreenerBaseInfoResponse>) => {
  const { t } = useTranslation();
  return (
    <>
      <CustomHead
        title={props.pageProps?.pageTitle ?? t('etfFundScreenerTitle')}
        description={
          props.pageProps?.pageDescription ?? t('etfFundScreenerDescription')
        }
        canonicalUrl={props.pageProps?.pageCanonicalUrl!}
      />
      {/* <HeaderWithBack title={t('etfScreener')} /> */}
      <Page data={props.data!} />
    </>
  );
};
export default EtfScreener;
export const getServerSideProps: GetServerSideProps<
  Response<TFundScreenerBaseInfoResponse>
> = async ({ res }) => {
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<TFundScreenerBaseInfoResponse>({
    path: addresses.fundScreenerEtfBaseInfo,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['fund', 'etf', 'etf-screener'],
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
