import {
  TCategory,
  TColumn,
  TGroup,
  TStrategy,
  TTopFilter,
} from 'modules/Shared/Models/Screener';
export type TFundScreenerBaseInfoResponse = {
  categories: TCategory[];
  columns: TColumn[];
  groups: TGroup[];
  strategies: TStrategy[];
  typeFilter?: TTopFilter;
  isBot?: boolean;
};
