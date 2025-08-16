import addreses, { apiMaskAddresses } from 'config/api/addresses';
import { convertTimeToDate } from 'helpers/utils/date';
import {
  MarketEnum,
  TConditionalOverviewType,
  TOverViewFunds,
  TOverViewIndustry,
  TOverViewStockResponseMonthly,
  TOverViewStockResult,
} from 'modules/MarketOverview/models';
import useApi from 'modules/Shared/Hooks/useApi';
import { StatusMarketEnum } from 'modules/Shared/Models';
import { useEffect } from 'react';
const ONE_HUNDRED_PERCENT = 100;

const useFetchData = (
  initData: TConditionalOverviewType,
  serverActiveTab: string,
  activeTab: string
) => {
  const [getStockData, loadingStockData, stockTabData] = useApi<
    TOverViewStockResponseMonthly,
    unknown
  >({
    mapper: (data) => {
      if (initData && serverActiveTab === addreses.marketInstrument)
        return initData;
      const currentDate = new Date();
      let bourseIndex;
      let faraBourseIndex;
      let hamVaznIndex;
      if (data && data?.bourse?.today) {
        const changeFormatData = data?.bourse.today?.map((x) => {
          return {
            value: x[1],
            date: convertTimeToDate(x[0], currentDate),
          };
        });
        const bourseFirstItem = changeFormatData?.find((x) => x.value !== null);
        const bourseLastItem = changeFormatData?.[changeFormatData?.length - 1];
        if (bourseFirstItem?.value && bourseLastItem?.value) {
          const changePrice = bourseLastItem.value - bourseFirstItem.value;
          bourseIndex = {
            today: changeFormatData,
            changePrice,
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
      if (data?.faraBourse?.today) {
        const changeFormatData = data?.faraBourse.today?.map((x) => {
          return {
            value: x[1],
            date: convertTimeToDate(x[0], currentDate),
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
      if (data?.hamVazn?.today) {
        const changeFormatData = data?.hamVazn.today?.map((x) => {
          return {
            value: x[1],
            date: convertTimeToDate(x[0], currentDate),
          };
        });
        const hamVaznFirstItem = changeFormatData?.find(
          (x) => x.value !== null
        );
        const hamVaznLastItem =
          changeFormatData?.[changeFormatData?.length - 1];
        if (hamVaznFirstItem?.value && hamVaznLastItem?.value) {
          const changePrice = hamVaznLastItem.value - hamVaznFirstItem.value;
          hamVaznIndex = {
            today: changeFormatData,
            changePrice,
            changePercent:
              (ONE_HUNDRED_PERCENT * changePrice) / hamVaznFirstItem.value,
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
        ...data,
        bourseIndex: bourseIndex ?? {},
        faraBourseIndex: faraBourseIndex ?? {},
        hamVaznIndex: hamVaznIndex ?? {},
      };
    },
    initialValue:
      serverActiveTab === addreses.marketInstrument
        ? (initData as TOverViewStockResult)
        : undefined,
  });
  const [getFundData, loadingFundData, fundsTabData] = useApi<TOverViewFunds>({
    initialValue:
      serverActiveTab === addreses.marketFund
        ? (initData as TOverViewFunds)
        : undefined,
  });
  const [getIndustryData, loadingIndustryData, industryTabData] =
    useApi<TOverViewIndustry>({
      initialValue:
        serverActiveTab === addreses.marketIndustry
          ? (initData as TOverViewIndustry)
          : undefined,
    });
  useEffect(() => {
    if (!stockTabData && activeTab === MarketEnum.stocks)
      getStockData.get(`${apiMaskAddresses.marketInstrument}`);
    else if (!fundsTabData && activeTab === MarketEnum.funds)
      getFundData.get(`${apiMaskAddresses.marketFund}`);
    else if (!industryTabData && activeTab === MarketEnum.industry)
      getIndustryData.get(`${apiMaskAddresses.marketIndustry}`);
  }, [activeTab]);

  return {
    industryTabData,
    fundsTabData,
    stockTabData,
    loadingStockData,
    loadingFundData,
    loadingIndustryData,
  };
};

export default useFetchData;
