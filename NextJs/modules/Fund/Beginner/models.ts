import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import { TColumn } from 'modules/Shared/Models/Screener';
type FundStrategyFundStrategyGroup = {
  parentStrategyModelId: number;
  strategyGroupModelId: number;
  strategyModelId: number;
};
type FundStrategyGroups = {
  id: number;
  title: string;
  info: string | null;
  viewType: number;
  order: number;
};
type FundStrategies = {
  imageUrl: string | null;
  preDefinedValues: TPreDefinedValue[];
  id: number;
  title: string;
  description: string;
  sortType: number;
  sortColumnId: number;
};
export type BeginnerResponse = {
  fundStrategyFundStrategyGroup: FundStrategyFundStrategyGroup[];
  fundStrategyGroups: FundStrategyGroups[];
  fundStrategies: FundStrategies[];
  columns:TColumn[]
};
export default BeginnerResponse;
