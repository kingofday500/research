import { SeriesOptionsType } from 'highcharts';
import { TStrategy } from 'modules/Shared/Models/Screener';
import { TCategory, TColumn, TGroup } from 'modules/Shared/Models/Screener';
import { Dispatch, SetStateAction } from 'react';
import {
  BasicFundData,
  CashFlowWithAUM,
  ProfitSharingItem,
} from '../../Shared/Models';

export type FundCompareBaseInfoItem = BasicFundData & {
  nationalCode: string;
};
export type FundCompareBaseInfoItemByColor = FundCompareBaseInfoItem & {
  color: string;
};
export enum CompareType {
  screenerInfo = 0,
  returns = 1,
  operation = 2,
  profitSharing = 3,
  assetComposition = 4,
  topIndustries = 5,
  portfoCombination = 6,
  bubble = 7,
  cancellationStatisticalNavDifference = 8,
  leverageFactor = 9,
  netCashFlow = 10,
  netAssetValue = 11,
}
export type KeyNumber = {
  [key: string]: [number, number, number?][];
};
export type CompareWithTimeline = {
  [key: string]: {
    data: [number, number, number?][];
    activityStartDate: string | null;
  };
};
export type FundCompareOperationItem = {
  nationalCode: string;
  month: number | null;
  threeMonth: number | null;
  sixMonth: number | null;
  year: number | null;
  fiveYear: number | null;
  allTime: number | null;
  fundDate: string | null;
};
export type FundCompareOperation = {
  [key: string]: {
    fundReturnsModel: FundCompareOperationItem;
    activityStartDate: string | null;
  };
};
export type FundCompareAsset = {
  nationalCode: string;
  fundUnitPercent: number;
  ccdPercent: number;
  otherAssetPercent: number;
  cashAndDepositPercent: number;
  stockPercent: number;
  bondPercent: number;
  date: string;
};
export type ContextModel = {
  type: CompareType | null;
  setType: Dispatch<SetStateAction<CompareType | null>>;
  fundsInfo: (FundCompareBaseInfoItem & { color: string })[];
  removeFund: (nc?: string) => void;
  addFund: (fund: FundCompareBaseInfoItem) => void;
};
export type ProfitSharingEntry = {
  [key: string]: {
    data: [number, number | null, number | null, number | null][];
    activityStartDate: string | null;
  };
};
export interface IprofitSharingData {
  [key: string]: {
    data: ProfitSharingItem[];
    activityStartDate: string | null;
  };
}
export interface ComparePtofitSharingResult {
  activityStartDate: Date;
  lastTrendDate: Date
  result: IprofitSharingData;
}
export type ScreenerCompareTypeResult = {
  totalCount: number;
  result: { [key: string]: any }[];
  groups: TGroup[];
  columns: TColumn[];
  categories: TCategory[];
};
export type ScreenerCompareTypeEntry = {
  records: any[];
} & Omit<ScreenerCompareTypeResult, 'result'>;
export type TopFiveIndustriesResponseItem = {
  key: string;
  title: string;
  value: number | null;
};
export type TopFiveIndustries = {
  fundIndustryStructureList: TopFiveIndustriesResponseItem[];
  date: string;
};
export type FundCompareTopFiveIndustries = {
  [key: string]: TopFiveIndustries;
};
export type TopIndustriesResult = {
  dates: string[];
  items: TopFiveIndustriesItem[];
};
export type TopFiveIndustriesItem = {
  key: string;
  title: string;
  values: { [key: string]: number | null };
};
export type NetCashFlowResponse = {
  [key: string]: {
    data: [number, number, number | null][];
    activityStartDate: string | null;
  };
};
export type NetCashFlowResult = {
  [key: string]: { data: CashFlowWithAUM[]; activityStartDate: string | null };
};
export type LeverageRatioItem = {
  date: number;
  leverageRatioInStockWeight: number | null;
  leverageRatio: number | null;
};

export type LeverageRatioResponse = {
  [key: string]: {
    data: [number, number, number | null][];
    activityStartDate: string | null;
  };
};
export type LeverageRatioResult = {
  [key: string]: {
    data: LeverageRatioItem[];
    activityStartDate: string | null;
  };
};
export type StrategiesResponse = {
  strategies: TStrategy[];
};
export default StrategiesResponse;
export type CustomPropertySeries = {
  data?: [number, number][];
  custom?: {
    nc: string;
  };
};
export type Series = SeriesOptionsType | CustomPropertySeries;
