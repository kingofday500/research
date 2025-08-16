import { GridApi } from 'ag-grid-community';
import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import { MutableRefObject, useEffect, useMemo, useRef, useState } from 'react';
import {
  ObjectTabsEnum,
  TMarketInfoFundItem,
  TMarketInfoIndutryItem,
  TMarketInfoOptionItem,
  TMarketInfoOptionItemResult,
  TMarketInfoSymbolItem,
} from '../models';
import useFundTypes from './useFundTypes';
import useQueueTypes from './useQueueTypes';
import useOptionType from 'modules/MarketInfo/Hooks/useOptionType';
interface IUseTab {
  ssrData: any[];
  defaultObjectTab: ObjectTabsEnum;
  activeObjectTab: ObjectTabsEnum;
  activeCategoryTab: string;
  gridApi: MutableRefObject<GridApi<any> | null>;
}

type TMarketInfoResault =
  | TMarketInfoSymbolItem[]
  | TMarketInfoFundItem[]
  | TMarketInfoIndutryItem[]
  | TMarketInfoOptionItemResult[];

type TMarketInfoResponse =
  | (
      | TMarketInfoSymbolItem[]
      | TMarketInfoFundItem[]
      | TMarketInfoIndutryItem[]
      | TMarketInfoOptionItem
    )
  | null;

const useData = ({
  activeObjectTab,
  ssrData,
  defaultObjectTab,
  gridApi,
  activeCategoryTab,
}: IUseTab) => {
  const flattedData = (data: any) => {
    const flatted =
      activeObjectTab === ObjectTabsEnum.option
        ? [
            ...(data as TMarketInfoOptionItem)?.options,
            ...(data as TMarketInfoOptionItem)?.instruments,
          ]
        : data;

    return flatted;
  };
  const filteringData = (data: any) => {
    const raw = data[activeObjectTab];
    if (activeObjectTab === ObjectTabsEnum.option) {
      const filteredByOptionType = (
        raw as TMarketInfoOptionItemResult[]
      ).filter((item) => {
        return item.categoryType === activeCategoryTab;
      });
      return filteredByOptionType;
    }

    return raw;
  };
  const isFirstLoad = useRef(true);
  const [data, setData] = useState<{
    [ObjectTabsEnum.stocks]: TMarketInfoSymbolItem[];
    [ObjectTabsEnum.fund]: TMarketInfoFundItem[];
    [ObjectTabsEnum.industry]: TMarketInfoIndutryItem[];
    [ObjectTabsEnum.option]: TMarketInfoOptionItemResult[];
  }>({
    [ObjectTabsEnum.stocks]:
      defaultObjectTab === ObjectTabsEnum.stocks ? ssrData : [],
    [ObjectTabsEnum.fund]:
      defaultObjectTab === ObjectTabsEnum.fund ? ssrData : [],
    [ObjectTabsEnum.industry]:
      defaultObjectTab === ObjectTabsEnum.industry ? ssrData : [],
    [ObjectTabsEnum.option]:
      defaultObjectTab === ObjectTabsEnum.option ? flattedData(ssrData) : [],
  });

  const initialData = useMemo(() => {
    const raw = filteringData(data);

    return raw;
  }, [data, activeObjectTab, activeCategoryTab]);

  const fundTypes = useFundTypes(data[ObjectTabsEnum.fund]);
  const queueTypes = useQueueTypes();
  const optionType = useOptionType();
  const [getItems, loading] = useApi<TMarketInfoResponse, TMarketInfoResault>({
    onSuccess: (res, { url }) => {
      gridApi.current!.hideOverlay();
      let key = '';

      switch (url) {
        case apiMaskAddresses.marketIndustryInfo:
          key = ObjectTabsEnum.industry;
          break;
        case apiMaskAddresses.marketOptionInfo:
          key = ObjectTabsEnum.option;
          break;
        case apiMaskAddresses.marketFundInfo:
          key = ObjectTabsEnum.fund;
          break;
        default:
          key = ObjectTabsEnum.stocks;
          break;
      }
      const marketInfoData = flattedData(res);
      setData((s) => ({
        ...s,
        [key]: marketInfoData,
      }));

      gridApi.current?.setGridOption(
        'rowData',
        filteringData(marketInfoData) as any
      );
    },
  });

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    if (data[activeObjectTab].length) {
      gridApi.current!.setGridOption(
        'rowData',
        filteringData(data)
      );
      return;
    }
    gridApi.current!.showLoadingOverlay();
    let url = '';
    switch (activeObjectTab) {
      case ObjectTabsEnum.fund:
        url = apiMaskAddresses.marketFundInfo;
        break;
      case ObjectTabsEnum.industry:
        url = apiMaskAddresses.marketIndustryInfo;
        break;
      case ObjectTabsEnum.option:
        url = apiMaskAddresses.marketOptionInfo;
        break;
      default:
        url = apiMaskAddresses.marketInstrumentInfo;
        break;
    }
    getItems.get(url);
  }, [activeObjectTab]);
  return {
    loading,
    initialData,
    fundTypes,
    queueTypes,
    optionType,
  };
};
export default useData;
