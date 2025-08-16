import addresses from 'config/api/addresses';
import { convertTimeToDate } from 'helpers/utils/date';
import Page from 'modules/MarketOverview/Components';
import {
  MarketEnum,
  TConditionalOverviewType,
  TOverViewStockResponse,
} from 'modules/MarketOverview/models';
import CustomHead from 'modules/Shared/Components/CustomHead';
import { Response, StatusMarketEnum } from 'modules/Shared/Models';
import { GetServerSideProps } from 'next';
import NotFound from './404';
import { ssrFetcher } from 'config/api/ssrFetcher';
const ONE_HUNDRED_PERCENT = 100;
const REVALIDATE_IN_SECONDS = 30;
const STALE_IN_SECONDS = 30;
type TProps = {
  res: Response<TConditionalOverviewType>;
  serverActiveTab: string;
};
const MarketOverViewPage = ({ res, serverActiveTab }: TProps) => {
  return (
    <>
      <CustomHead
        title={res.pageProps?.pageTitle ?? ''}
        description={res.pageProps?.pageDescription ?? ''}
        canonicalUrl={res.pageProps?.pageCanonicalUrl!}
      />
      {!res.isSuccess || !res.data ? (
        <NotFound />
      ) : (
        <Page data={res.data} serverActiveTab={serverActiveTab} />
      )}
    </>
  );
};

export default MarketOverViewPage;
export const getServerSideProps: GetServerSideProps<TProps> = async (
  context
) => {
  let tabAddress: string;

  switch (context.query.object) {
    case MarketEnum.stocks:
      tabAddress = addresses.marketInstrument;
      break;
    case MarketEnum.funds:
      tabAddress = addresses.marketFund;
      break;
    case MarketEnum.industry:
      tabAddress = addresses.marketIndustry;
      break;
    default:
      tabAddress = addresses.marketInstrument;
      break;
  }
  context.res.setHeader(
    'Cache-Control',
    `public, s-maxage=${REVALIDATE_IN_SECONDS}, stale-while-revalidate=${STALE_IN_SECONDS}`
  );
  const response = await ssrFetcher<TOverViewStockResponse>({
    path: tabAddress,
    options: {
      next: {
        revalidate: REVALIDATE_IN_SECONDS,
        tags: ['market', 'market-overview'],
      },
    },
  });
  if (
    response.isOk &&
    (!context.query.marketTab ||
      context.query.marketTab === MarketEnum.stocks) &&
    !!response.props?.data
  ) {
    const { data } = response.props;
    const currentDate = new Date();
    let bourseIndex;
    let faraBourseIndex;
    let hamVaznIndex;
    if (data?.bourse) {
      const todayBourse = data?.bourse?.today;
      const firstItem = todayBourse
        ? Number(
            todayBourse?.find((x) => x.split('|')[1] !== null)?.split('|')?.[1]
          )
        : 0;
      const changeFormatData = todayBourse?.map((x) => {
        const [time, value] = x.split('|');
        const valueChange =
          firstItem && value ? Number(value) - (firstItem ?? 0) : 0;
        return {
          value: parseInt(value, 10),
          date: convertTimeToDate(time, currentDate),
          valueChange,
          percentageChange: firstItem
            ? (100 * valueChange) / (firstItem ?? 0)
            : 0,
        };
      });

      const bourseFirstItem = changeFormatData?.find((x) => x.value !== null);
      const bourseLastItem = changeFormatData?.[changeFormatData?.length - 1];
      if (bourseFirstItem?.value && bourseLastItem?.value) {
        const changePrice = bourseLastItem.value - bourseFirstItem.value;
        bourseIndex = {
          today: changeFormatData,
          changePrice,
          tradeValue: data?.bourse.tradeValue,
          changePercent:
            (ONE_HUNDRED_PERCENT * changePrice) / bourseFirstItem.value,
          lastIndex: bourseLastItem.value,
          marketTrend:
            bourseLastItem.value > bourseFirstItem.value
              ? StatusMarketEnum.bullMarket
              : StatusMarketEnum.bearMarket,
        };
      }
    }
    if (data?.faraBourse) {
      const todayFarabourse = data?.faraBourse?.today;
      const firstItem = todayFarabourse
        ? Number(
            todayFarabourse
              ?.find((x) => x.split('|')[1] !== null)
              ?.split('|')?.[1]
          )
        : 0;
      const changeFormatData = todayFarabourse?.map((x) => {
        const [time, value] = x.split('|');
        const valueChange =
          firstItem && value ? Number(value) - (firstItem ?? 0) : 0;
        return {
          value: parseInt(value, 10),
          date: convertTimeToDate(time, currentDate),
          valueChange,
          percentageChange: firstItem
            ? (100 * valueChange) / (firstItem ?? 0)
            : 0,
        };
      });

      const faraBourseFirstItem = changeFormatData?.find(
        (x) => x.value !== null
      );
      const faraBourseLastItem =
        changeFormatData?.[changeFormatData?.length - 1];
      if (faraBourseFirstItem?.value && faraBourseLastItem?.value) {
        const changePrice =
          faraBourseLastItem.value - faraBourseFirstItem.value;
        faraBourseIndex = {
          today: changeFormatData,
          changePrice,
          tradeValue: data?.faraBourse.tradeValue ?? '-',
          changePercent:
            (ONE_HUNDRED_PERCENT * changePrice) / faraBourseFirstItem.value,
          lastIndex: faraBourseLastItem.value,
          marketTrend:
            faraBourseLastItem.value > faraBourseFirstItem.value
              ? StatusMarketEnum.bullMarket
              : StatusMarketEnum.bearMarket,
        };
      }
    }
    if (data?.hamVazn) {
      const todayHamvazn = data?.hamVazn?.today;
      const firstItem = todayHamvazn
        ? Number(
            todayHamvazn?.find((x) => x.split('|')[1] !== null)?.split('|')?.[1]
          )
        : 0;
      const changeFormatData = todayHamvazn?.map((x) => {
        const [time, value] = x.split('|');
        const valueChange =
          firstItem && value ? Number(value) - (firstItem ?? 0) : 0;
        return {
          value: parseInt(value, 10),
          date: convertTimeToDate(time, currentDate),
          valueChange,
          percentageChange: firstItem
            ? (100 * valueChange) / (firstItem ?? 0)
            : 0,
        };
      });

      const hamVaznFirstItem = changeFormatData?.find((x) => x.value !== null);
      const hamVaznLastItem = changeFormatData?.[changeFormatData?.length - 1];
      if (hamVaznFirstItem?.value && hamVaznLastItem?.value) {
        const changePrice = hamVaznLastItem.value - hamVaznFirstItem.value;
        hamVaznIndex = {
          today: changeFormatData,
          changePrice,
          changePercent:
            (ONE_HUNDRED_PERCENT * changePrice) / hamVaznFirstItem.value,
          lastIndex: hamVaznLastItem.value,
          marketTrend:
            hamVaznLastItem.value > hamVaznFirstItem.value
              ? StatusMarketEnum.bullMarket
              : StatusMarketEnum.bearMarket,
        };
      }
    }
    delete data?.bourse;
    delete data?.faraBourse;
    delete data?.hamVazn;
    return {
      props: {
        res: {
          ...response.props,
          data: {
            ...data,
            bourseIndex: bourseIndex ?? {},
            faraBourseIndex: faraBourseIndex ?? {},
            hamVaznIndex: hamVaznIndex ?? {},
          },
        },
        serverActiveTab: tabAddress,
      } as TProps,
      notFound: response.notFound,
    };
  }
  return {
    props: {
      res: response.props,
      serverActiveTab: tabAddress,
    },
    notFound: response.notFound,
  };
  // return await SSRRequestHandler<TOverViewStockResponse>(context.res, {
  //   cache: {
  //     maxAge: 240,
  //     revalidate: 300,
  //   },
  //   callback: async () =>
  //     await apiAxios.get(tabAddress, {
  //       headers: {
  //         Cookie: context.req.headers.cookie,
  //       },
  //     }),
  //   resultMapper(result) {
  //     if (
  //       !context.query.marketTab ||
  //       context.query.marketTab === MarketEnum.stocks
  //     ) {
  //       const { data } = result;
  //       const currentDate = new Date();
  //       let bourseIndex;
  //       let faraBourseIndex;
  //       let hamVaznIndex;
  //       if (result.data && data?.bourse) {
  //         const todayBourse = data?.bourse?.today;
  //         const firstItem = todayBourse
  //           ? Number(
  //               todayBourse
  //                 ?.find((x) => x.split('|')[1] !== null)
  //                 ?.split('|')?.[1]
  //             )
  //           : 0;
  //         const changeFormatData = todayBourse?.map((x) => {
  //           const [time, value] = x.split('|');
  //           const valueChange =
  //             firstItem && value ? Number(value) - (firstItem ?? 0) : 0;
  //           return {
  //             value: parseInt(value, 10),
  //             date: convertTimeToDate(time, currentDate),
  //             valueChange,
  //             percentageChange: firstItem
  //               ? (100 * valueChange) / (firstItem ?? 0)
  //               : 0,
  //           };
  //         });

  //         const bourseFirstItem = changeFormatData?.find(
  //           (x) => x.value !== null
  //         );
  //         const bourseLastItem =
  //           changeFormatData?.[changeFormatData?.length - 1];
  //         if (bourseFirstItem?.value && bourseLastItem?.value) {
  //           const changePrice = bourseLastItem.value - bourseFirstItem.value;
  //           bourseIndex = {
  //             today: changeFormatData,
  //             changePrice,
  //             tradeValue: data?.bourse.tradeValue,
  //             changePercent:
  //               (ONE_HUNDRED_PERCENT * changePrice) / bourseFirstItem.value,
  //             lastIndex: bourseLastItem.value,
  //             marketTrend:
  //               bourseLastItem.value > bourseFirstItem.value
  //                 ? StatusMarketEnum.bullMarket
  //                 : StatusMarketEnum.bearMarket,
  //           };
  //         }
  //       }
  //       if (result.data && data?.faraBourse) {
  //         const todayFarabourse = data?.faraBourse?.today;
  //         const firstItem = todayFarabourse
  //           ? Number(
  //               todayFarabourse
  //                 ?.find((x) => x.split('|')[1] !== null)
  //                 ?.split('|')?.[1]
  //             )
  //           : 0;
  //         const changeFormatData = todayFarabourse?.map((x) => {
  //           const [time, value] = x.split('|');
  //           const valueChange =
  //             firstItem && value ? Number(value) - (firstItem ?? 0) : 0;
  //           return {
  //             value: parseInt(value, 10),
  //             date: convertTimeToDate(time, currentDate),
  //             valueChange,
  //             percentageChange: firstItem
  //               ? (100 * valueChange) / (firstItem ?? 0)
  //               : 0,
  //           };
  //         });

  //         const faraBourseFirstItem = changeFormatData?.find(
  //           (x) => x.value !== null
  //         );
  //         const faraBourseLastItem =
  //           changeFormatData?.[changeFormatData?.length - 1];
  //         if (faraBourseFirstItem?.value && faraBourseLastItem?.value) {
  //           const changePrice =
  //             faraBourseLastItem.value - faraBourseFirstItem.value;
  //           faraBourseIndex = {
  //             today: changeFormatData,
  //             changePrice,
  //             tradeValue: data?.faraBourse.tradeValue ?? '-',
  //             changePercent:
  //               (ONE_HUNDRED_PERCENT * changePrice) / faraBourseFirstItem.value,
  //             lastIndex: faraBourseLastItem.value,
  //             marketTrend:
  //               faraBourseLastItem.value > faraBourseFirstItem.value
  //                 ? StatusMarketEnum.bullMarket
  //                 : StatusMarketEnum.bearMarket,
  //           };
  //         }
  //       }
  //       if (result.data && data?.hamVazn) {
  //         const todayHamvazn = data?.hamVazn?.today;
  //         const firstItem = todayHamvazn
  //           ? Number(
  //               todayHamvazn
  //                 ?.find((x) => x.split('|')[1] !== null)
  //                 ?.split('|')?.[1]
  //             )
  //           : 0;
  //         const changeFormatData = todayHamvazn?.map((x) => {
  //           const [time, value] = x.split('|');
  //           const valueChange =
  //             firstItem && value ? Number(value) - (firstItem ?? 0) : 0;
  //           return {
  //             value: parseInt(value, 10),
  //             date: convertTimeToDate(time, currentDate),
  //             valueChange,
  //             percentageChange: firstItem
  //               ? (100 * valueChange) / (firstItem ?? 0)
  //               : 0,
  //           };
  //         });

  //         const hamVaznFirstItem = changeFormatData?.find(
  //           (x) => x.value !== null
  //         );
  //         const hamVaznLastItem =
  //           changeFormatData?.[changeFormatData?.length - 1];
  //         if (hamVaznFirstItem?.value && hamVaznLastItem?.value) {
  //           const changePrice = hamVaznLastItem.value - hamVaznFirstItem.value;
  //           hamVaznIndex = {
  //             today: changeFormatData,
  //             changePrice,
  //             changePercent:
  //               (ONE_HUNDRED_PERCENT * changePrice) / hamVaznFirstItem.value,
  //             lastIndex: hamVaznLastItem.value,
  //             marketTrend:
  //               hamVaznLastItem.value > hamVaznFirstItem.value
  //                 ? StatusMarketEnum.bullMarket
  //                 : StatusMarketEnum.bearMarket,
  //           };
  //         }
  //       }
  //       delete data?.bourse;
  //       delete data?.faraBourse;
  //       delete data?.hamVazn;

  //       return {
  //         ...result,
  //         data: {
  //           ...data,
  //           bourseIndex: bourseIndex ?? {},
  //           faraBourseIndex: faraBourseIndex ?? {},
  //           hamVaznIndex: hamVaznIndex ?? {},
  //         },
  //       };
  //     }
  //     return result;
  //   },
  //   extraParams: {
  //     serverActiveTab: tabAddress,
  //   },
  // });
};
