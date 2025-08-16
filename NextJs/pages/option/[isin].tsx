import config from 'config';
import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { navigateTo } from 'config/routes';
import { convertToRealId } from 'helpers/utils/queryString';
import Page from 'modules/Option/Details/Components';
import TOptionBaseInfoResponse from 'modules/Option/Details/Models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { SSRWrapper } from 'modules/Shared/Components/SSRWrapper';
import { Response } from 'modules/Shared/Models';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useTranslation } from 'react-i18next';

const REVALIDATE_IN_SECONDS = 30;
const NOT_FOUND_STATUS = 404;

type TOptionProps = {
  isOk: boolean;
  res: Response<TOptionBaseInfoResponse> | null;
  statusCode?: number;
};
const SingleOption = ({ res, statusCode, isOk }: TOptionProps) => {
  const { t } = useTranslation();
  return (
    <SSRWrapper statusCode={statusCode} isOk={isOk}>
      <CustomHead
        title={res?.pageProps?.pageTitle ?? ''}
        description={res?.pageProps?.pageDescription ?? ''}
        canonicalUrl={res?.pageProps?.pageCanonicalUrl ?? ''}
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
              position: 3,
              name: res?.data?.optionName,
            },
          ],
        }}
      />
      <HeaderWithBack />
      {!!res?.data && <Page key={res?.data.instrumentIsin} data={res?.data} />}
    </SSRWrapper>
  );
};
export default SingleOption;

export const getStaticPaths: GetStaticPaths = async () => {
  return { paths: [], fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps<
  TOptionProps,
  { isin: string }
> = async (context) => {
  const isin = context.params?.isin;
  const response = await ssrFetcher<TOptionBaseInfoResponse>({
    path: `${addresses.optionDetailsBaseInfo}?isin=${convertToRealId(isin as string)}`,
  });
  return {
    props: {
      isOk: response.isOk,
      res: response.props,
      statusCode: response.statusCode,
    },
    revalidate: REVALIDATE_IN_SECONDS,
    notFound: response.statusCode === NOT_FOUND_STATUS,
  };
};
