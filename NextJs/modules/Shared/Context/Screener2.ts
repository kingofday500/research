import { GridApi } from 'ag-grid-community';
import {
  createContext,
  Dispatch,
  MutableRefObject,
  RefObject,
  SetStateAction,
} from 'react';
import {
  ITopFilterItem,
  ScreenerTypeEnum,
  TCategory,
  TColumnInfo,
  TCompareInfo,
  TFilter,
  TFilterInfo,
  TGroup,
  TStrategy,
} from '../Models/Screener2';

export const ScreenerContext = createContext<{
  title: string;
  rowKey: string;
  groupedByColumnName?: string;
  defaultActiveTopFilter: string | null;
  gridApi?: RefObject<GridApi<any>>;
  defaultGroups: TGroup[];
  filters: TFilter[];
  columnsInfo: TColumnInfo[];
  filtersInfo: TFilterInfo[];
  categories: TCategory[];
  userStrategiesApiAddress?: string;
  watchListApiAddress?: string;
  clearTopFilter?: MutableRefObject<(() => void) | undefined>;
  selectedStrategy: TStrategy | null;
  userStrategies: TStrategy[];
  loadingUserData?: boolean;
  strategies: TStrategy[];
  type: ScreenerTypeEnum;
  compareItems: any[];
  compareInfo?: TCompareInfo;
  rowGroupCounts?: MutableRefObject<
    | {
        [key: string]: number;
      }
    | undefined
  >;
  activeGroup?: MutableRefObject<TGroup>;
  toggleToShowEtf?: MutableRefObject<(show: boolean) => void>;
  updateTopFilters?: MutableRefObject<(items: ITopFilterItem[]) => void>;
  toggleCompare: () => void;
  toggleStarModal: Dispatch<SetStateAction<boolean>>;
  setCompareItems: Dispatch<SetStateAction<any[]>>;
  handleUpdateGroupColumns: (group: TGroup) => void;
  setUserStrategies: Dispatch<SetStateAction<TStrategy[]>>;
  getCount: (newFilters: TFilter[]) => number;
  executeFilters: (newFilters: TFilter[]) => void;
  executeTopFilters: (newFilters: TFilter[]) => void;
  executeGroupFilters: (newGroup: TGroup, currentFilters: TFilter[]) => void;
  executeStrategyFilters: (strategy: TStrategy | null) => void;
  executeStopForbiddenFilter: (
    showStoppedForbiddens: boolean,
    newFilters: TFilter[]
  ) => void;
  executeToggleGrouping: (enabled: boolean, newFilters: TFilter[]) => void;
  executeEtfFilter: (showEtf: boolean, newFilters: TFilter[]) => void;
  excludeStoppedForbiddenStocks?: MutableRefObject<boolean>;
  excludeEtf?: MutableRefObject<boolean>;
  isWithoutGrouping?: MutableRefObject<boolean>;
}>({
  title: '',
  rowKey: '',
  defaultActiveTopFilter: null,
  filters: [],
  defaultGroups: [],
  categories: [],
  filtersInfo: [],
  columnsInfo: [],
  strategies: [],
  selectedStrategy: null,
  type: ScreenerTypeEnum.mutualScreener,
  userStrategies: [],
  compareItems: [],
  toggleCompare: () => {},
  toggleStarModal: () => {},
  setCompareItems: () => {},
  executeToggleGrouping: () => {},
  handleUpdateGroupColumns: () => {},
  getCount: () => 0,
  executeFilters: () => {},
  executeTopFilters: () => {},
  executeGroupFilters: () => {},
  executeStrategyFilters: () => {},
  setUserStrategies: () => {},
  executeStopForbiddenFilter: () => {},
  executeEtfFilter: () => {},
});
