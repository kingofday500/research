import config from 'config';
import addresses from 'config/api/addresses';
import { ssrFetcher } from 'config/api/ssrFetcher';
import { navigateTo } from 'config/routes';
import { convertToRealId, isIdValid } from 'helpers/utils/queryString';
import Page from 'modules/Fund/MutualLeverage/Components';
import { MutualLeverageBaseInfoResponse } from 'modules/Fund/Shared/Models';
import Gone from 'modules/Gone';
import CustomHead from 'modules/Shared/Components/CustomHead';
import HeaderWithBack from 'modules/Shared/Components/HeaderWithBack.mobile';
import { SSRWrapper } from 'modules/Shared/Components/SSRWrapper';
import { Response } from 'modules/Shared/Models';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useTranslation } from 'react-i18next';

const REMOVED_PERMANENTLY_STATUS = 410;
const NOT_FOUND_STATUS = 404;
const REVALIDATE_IN_SECONDS = 30;

type TFundMutualLeverageProps = {
  isOk: boolean;
  res: Response<MutualLeverageBaseInfoResponse> | null;
  statusCode?: number;
};
const MutualLeverage = ({
  res,
  statusCode,
  isOk,
}: TFundMutualLeverageProps) => {
  const { t } = useTranslation();

  if (statusCode === REMOVED_PERMANENTLY_STATUS) return <Gone />;
  return (
    <SSRWrapper statusCode={statusCode} isOk={isOk}>
      <CustomHead
        title={res?.pageProps?.pageTitle ?? ''}
        description={res?.pageProps?.pageDescription ?? ''}
        canonicalUrl={res?.pageProps?.pageCanonicalUrl ?? ''}
        image={res?.data?.icon}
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
              position: 2,
              name: t('fundScreener'),
              item: `${config.outerNextServerUrl}${navigateTo.fundScreener}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: res?.data?.topInfo?.nickName ?? res?.data?.name,
            },
          ],
        }}
      />
      <HeaderWithBack />
      {!!res?.data && <Page key={res.data.nationalCode} data={res?.data} />}
    </SSRWrapper>
  );
};
export default MutualLeverage;

export const getStaticPaths: GetStaticPaths = async () => {
  return { paths: [], fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps<
  TFundMutualLeverageProps,
  { nationalCode: string }
> = async (context) => {
  const nationalCode = context.params?.nationalCode;
  const isValid = isIdValid(nationalCode as string);
  if (!isValid) {
    return {
      props: {
        isOk: false,
        res: null,
        statusCode: REMOVED_PERMANENTLY_STATUS,
      },
      notFound: true,
    };
  }

  const response = await ssrFetcher<MutualLeverageBaseInfoResponse>({
    path: `${addresses.fundDetailsMutualLeverageBaseInfo}?nationalCode=${convertToRealId(nationalCode as string)}`,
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
