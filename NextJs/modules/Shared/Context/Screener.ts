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
  TColumn,
  TCompareInfo,
  TGroup,
  TPreDefinedValue,
  TStrategy,
} from '../Models/Screener';
export const ScreenerContext = createContext<{
  title: string;
  rowKey: string;
  groupedByColumnName?: string;
  defaultActiveTopFilter: string | null;
  gridApi?: RefObject<GridApi<any>>;
  filters: TPreDefinedValue[];
  columns: TColumn[];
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
  getCount: (newFilters: TPreDefinedValue[]) => number;
  executeFilters: (newFilters: TPreDefinedValue[]) => void;
  executeTopFilters: (newFilters: TPreDefinedValue[]) => void;
  executeGroupFilters: (
    newGroup: TGroup,
    currentFilters: TPreDefinedValue[]
  ) => void;
  executeStrategyFilters: (strategy: TStrategy | null) => void;
  executeStopForbiddenFilter: (
    showStoppedForbiddens: boolean,
    newFilters: TPreDefinedValue[]
  ) => void;
  executeToggleGrouping: (
    enabled: boolean,
    newFilters: TPreDefinedValue[]
  ) => void;
  executeEtfFilter: (showEtf: boolean, newFilters: TPreDefinedValue[]) => void;
  excludeStoppedForbiddenStocks?: MutableRefObject<boolean>;
  excludeEtf?: MutableRefObject<boolean>;
  isWithoutGrouping?: MutableRefObject<boolean>;
}>({
  title: '',
  rowKey: '',
  groupedByColumnName: '',
  defaultActiveTopFilter: null,
  filters: [],
  columns: [],
  categories: [],
  userStrategies: [],
  selectedStrategy: null,
  strategies: [],
  type: ScreenerTypeEnum.mutualScreener,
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
