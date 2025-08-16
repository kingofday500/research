import {
  TCategory,
  TColumn,
  TGroup,
  TStrategy,
  TPreDefinedValue
} from 'modules/Shared/Models/Screener';
export type TypeFilter = {
  title: string;
  data: {
    label: string;
    count: number;
    mutualCount: number;
    preDefinedValues: TPreDefinedValue[];
  }[];
};
export interface Record {
  InstrumentIsin: string;
  [key: string]: any;
}
export type ContextModel = {
  columns: TColumn[];
  categories: TCategory[];
  loading: boolean;
};
export type StockScreenerMainInfo = [string, string][];
export type StockScreenerBaseInfo = {
  categories: TCategory[];
  columns: TColumn[];
  groups: TGroup[];
  strategies: TStrategy[];
  data: { [key: string]: any }[];
  typeFilter?: TypeFilter;
  isBot?: boolean;
};
export enum StockScreenerControlActionType {
  toggleFiltersModal,
  toggleSaveFiltersModal,
  updateStrategies,
  toggleSaveStrategyModal,
}
export type StockScreenerControlAction =
  | {
      type: StockScreenerControlActionType.updateStrategies;
      payload: TStrategy[];
    }
  | {
      type: StockScreenerControlActionType.toggleSaveStrategyModal;
      payload: boolean;
    }
  | {
      type: StockScreenerControlActionType.toggleFiltersModal;
      payload: boolean;
    }
  | {
      type: StockScreenerControlActionType.toggleSaveFiltersModal;
      payload: boolean;
    };
