import { BodyScrollEvent, ColDef, GridApi, IRowNode } from 'ag-grid-community';
import routes from 'config/routes';
import { changeQueryString, getQueryStrings } from 'helpers/utils/queryString';
import {
  EQueueTypeEnum,
  FundTypeEnum,
  OptionTypeEnum,
} from 'modules/Shared/Models/Fund';
import { useRouter } from 'next/router';
import { MutableRefObject, useCallback, useRef, useState } from 'react';
import { ObjectTabsEnum, TMarketInfoTab } from '../models';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
type IUseControl = {
  gridApi: MutableRefObject<GridApi<any> | null>;
  initialColumns: ColDef[];
  tabs: TMarketInfoTab[];
  defaultObjectTab: ObjectTabsEnum;
  defaultCategoryTab: string;
};
const useControl = ({
  gridApi,
  tabs,
  defaultObjectTab,
  defaultCategoryTab,
}: IUseControl) => {
  const router = useRouter();
  const scrollRef = useRef<NodeJS.Timeout>();
  const [isComingSoonOpen, toggleComingSoon] = useState(false);
  const [activeObjectTab, setActiveObjectTab] =
    useState<ObjectTabsEnum>(defaultObjectTab);
  const [activeCategoryTab, setActiveCategoryTab] =
    useState<string>(defaultCategoryTab);
  const activeQueueType = useRef<string>(
    router.query.queue_type ? (router.query.queue_type as string) : 'all'
  );
  const activeOptionType = useRef<string>(
    router.query.option_type ? (router.query.option_type as string) : 'all'
  );
  const selectedFundType = useRef<string>(
    router.query.fund_type ? (router.query.fund_type as string) : 'all'
  );

  const handleChangeObject = (tab: string) => {
    setActiveObjectTab(tab as ObjectTabsEnum);
    const childs = tabs.find((x) => x.key === tab)?.children!;
    setActiveCategoryTab(childs[0].key!);
    gridApi?.current?.setGridOption('columnDefs', childs[0].columns!);
    delete router.query.category;
    activeQueueType.current = 'all';
    selectedFundType.current = 'all';
    gridApi.current?.onFilterChanged();
    router.replace(
      {
        ...router,
        query: { object: tab },
      },
      undefined,
      {
        shallow: true,
      }
    );
    gridApi.current?.refreshClientSideRowModel();
    scrollRef.current = setTimeout(() => {
      const gridBody = document.getElementsByClassName(
        'ag-body-horizontal-scroll-viewport'
      )[0];
      gridBody.scrollLeft = 0;
    }, 500);
  };
  const handleChangeCtageory = (tab: string) => {
    setActiveCategoryTab(tab);
    const qs = getQueryStrings();
    const object = qs.object ?? activeObjectTab;
    activeQueueType.current = 'all';
    selectedFundType.current = 'all';
    activeOptionType.current = 'all';
    const columns = tabs
      .find((x) => x.key === object)
      ?.children?.find((x) => x.key === tab)?.columns!;
    gridApi?.current?.setGridOption('columnDefs', columns);

    const newUrl = `${routes.marketInfo}?object=${object}&category=${tab}`;
    changeQueryString(newUrl);

    gridApi.current?.onFilterChanged();
    gridApi.current?.refreshClientSideRowModel();
    if (scrollRef.current) {
      clearTimeout(scrollRef.current);
    }
    scrollRef.current = setTimeout(() => {
      const gridBody = document.getElementsByClassName(
        'ag-body-horizontal-scroll-viewport'
      )[0];
      gridBody.scrollLeft = 0;
    }, 500);
  };
  const onSelectFundType = useCallback((type: string) => {
    selectedFundType.current = type;
    gridApi.current?.onFilterChanged();
    gridApi.current?.refreshCells({ force: true });
  }, []);
  const onSelectQueueType = useCallback((type: string) => {
    activeQueueType.current = type;
    gridApi.current?.onFilterChanged();
  }, []);
  const onSelectOptionType = useCallback((type: string) => {
    activeOptionType.current = type;
    gridApi.current?.onFilterChanged();
  }, []);
  const isExternalFilterPresent = useCallback((): boolean => {
    gridApi.current?.refreshClientSideRowModel();
    return (
      (activeObjectTab === ObjectTabsEnum.fund &&
        selectedFundType.current !== 'all') ||
      (activeObjectTab === ObjectTabsEnum.stocks &&
        activeCategoryTab === 'buySellQueues') ||
      (activeObjectTab === ObjectTabsEnum.option &&
        activeCategoryTab === 'callAndPutOptions')
    );
  }, [activeObjectTab, activeCategoryTab]);
  const doesExternalFilterPass = useCallback(
    (node: IRowNode<any>): boolean => {
      if (node.data) {
        if (
          activeObjectTab === ObjectTabsEnum.fund &&
          selectedFundType.current
        ) {
          switch (selectedFundType.current) {
            case FundTypeEnum.others:
              return !node.data.isImportantType;
            default:
              return node.data.fundTypeCode === selectedFundType.current;
          }
        } else if (
          activeObjectTab === ObjectTabsEnum.stocks &&
          activeCategoryTab === 'buySellQueues'
        ) {
          switch (activeQueueType.current) {
            case EQueueTypeEnum.buy:
              return (
                node.data.queueType === parseFloat(activeQueueType.current)
              );

            case EQueueTypeEnum.sell:
              return (
                node.data.queueType === parseFloat(activeQueueType.current)
              );

            default:
              return (
                typeof node.data.queueType !== 'undefined' &&
                node.data.queueType !== null
              );
          }
        } else if (
          activeObjectTab === ObjectTabsEnum.option &&
          activeCategoryTab === 'callAndPutOptions'
        ) {
          switch (activeOptionType.current) {
            case OptionTypeEnum.buy:
              return (
                node.data.optionType === parseFloat(activeOptionType.current)
              );

            case OptionTypeEnum.sell:
              return (
                node.data.optionType === parseFloat(activeOptionType.current)
              );

            default:
              return (
                typeof node.data.optionType !== 'undefined' &&
                node.data.optionType !== null
              );
          }
        }
      }
      return true;
    },
    [activeObjectTab, activeCategoryTab]
  );
  const onGridScroll = useCallback((e: BodyScrollEvent) => {
    if (!detectingIsMobile()) return;
    const cols = gridApi.current?.getColumnDefs();
    if (!cols) return;
    gridApi.current?.setGridOption(
      'columnDefs',
      cols.map((c) =>
        (c as ColDef).field === 'symbol'
          ? {
              ...c,
              width: e.left > 2 ? 80 : 130,
            }
          : c
      )
    );
  }, []);
  return {
    activeObjectTab,
    setActiveObjectTab: handleChangeObject,
    activeCategoryTab,
    setActiveCategoryTab: handleChangeCtageory,
    tabs,
    isComingSoonOpen,
    onSelectFundType,
    onSelectQueueType,
    onSelectOptionType,
    isExternalFilterPresent,
    doesExternalFilterPass,
    setFundType: onSelectFundType,
    onGridScroll,
    toggleComingSoon,
  };
};
export default useControl;
