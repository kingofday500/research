import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import 'intro.js/introjs.css';
import Page from 'modules/Option/Screener/Components';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response } from 'modules/Shared/Models';
import { TScreenerBaseInfoResponse } from 'modules/Shared/Models/Screener2';
import { GetServerSideProps } from 'next';
const REVALIDATE_IN_SECONDS = 60;
const Screener = (props: Response<TScreenerBaseInfoResponse>) => {
  return (
    <>
      <CustomHead
        title={props?.pageProps?.pageTitle ?? ''}
        description={props?.pageProps?.pageDescription ?? ''}
        canonicalUrl={props?.pageProps?.pageCanonicalUrl!}
      />
      <Page data={props.data! as TScreenerBaseInfoResponse} />
    </>
  );
};
export default Screener;
export const getServerSideProps: GetServerSideProps = async () => {
  const response = await ssrFetcher<TScreenerBaseInfoResponse>({
    path: addresses.optionScreenerBaseInfo,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['screener', 'options', 'option-screener'],
      },
    },
  });
  return {
    props: response.props,
    notFound:
      !isFeatureConfirmed(featuresEnum.option_screener) || response.notFound,
  };
};
