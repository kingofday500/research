import { BasicFundData } from 'modules/Fund/Shared/Models';
import { TableColumns } from 'modules/Shared/Components/Table';
import { TFilterValue, TPreDefinedValue } from 'modules/Shared/Models/Screener';

export type FixedIncomeItem = Omit<BasicFundData, 'fundType'> & {
  dividendIntervalPeriod?: number;
  nationalCode: string;
  price: number;
  lastPriceChangePercent: number;
  month: number;
  year: number;
  rank?: number;
  activityStartDate: string;
  webSite?: string;
  buyUrl: string;
};
export type GoldItem = Omit<BasicFundData, 'fundType'> & {
  rank?: number;
  nationalCode: string;
  lastPrice: number;
  lastPriceChangePercent: number;
  tradeCapital: number;
  bubbleLive: number;
  activityStartDate: string;
  month: number;
  year: number;
  buyUrl: string;
};
export type TitleAndDesc = {
  title: string;
  description: string;
};
export type TIntroduction = TitleAndDesc & {
  src: string;
  alt: string;
};
export type TGuideChoosing = {
  title: string;
  descriptions: string[];
  image?: string;
  details?: string[];
};
export type Strategies = {
  title: string;
  preDefinedValues: TPreDefinedValue[];
};
export type FundBestResponse<T> = {
  list: T[];
  filters: TFilterValue[];
  strategies?: Strategies[];
};

export type Columns<T> = {
  desktop: TableColumns<T>[];
  responsive: TableColumns<T>[];
};
export type TSimilarContent = {
  title: string;
  content: { title: string; link: string }[];
};
export type FundScreener = {
  description: string;
  labelButton: string;
};
export type TDifferences = TitleAndDesc & {
  fundScreener: FundScreener;
};
