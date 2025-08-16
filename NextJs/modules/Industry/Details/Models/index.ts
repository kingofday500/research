import { ChartRangeType, TOverView } from 'modules/Shared/Models';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import { TrendChartProps } from 'modules/Shared/Models/Trends';

export interface TopInfo {
  isin: string;
  name: string;
  last: number;
  changePercentageRelativeToPreviousDay: number;
  updateDateTime: string;
  changeAmount: number;
  faraBourseAffect: number;
  bourseAffect: number;
  icon: string;
  tsetmcURL: string;
  codalUrl: string;
}
type value = number | null;
export type IndustryReturnsEntry =
  | [number, value, value]
  | [number, value, value, value];

export interface ColumnChartItem {
  symbol: string;
  value: number;
  pageUrl: string;
  tradeQuantity?: number;
  AverageVolume30D?: number;
  tradeCapital?: number;
}

export interface TOverViewTabsData {
  data: ColumnChartItem[];
  groupId?: number;
  columnId?: number;
}
export type TrendFilterProps = {
  dates: [null | Date, null | Date];
  range: ChartRangeType | null;
};
export type TrendProps = {
  activityStartDate: string;
  lastTrendDate: string;
};
export interface Scale {
  scaleTitle: string;
  instrumentOfIndustryPercentage: number;
  floatingStocksPercent: number;
  percentageOfLastProfit: number;
}
export interface FurtherInfo {
  opMargin: number;
  npMargin: number;
  gpMargin: number;
  averageValue30D: number;
  averageValue90D: number;
  averageValue1Y: number;
  ptoB: number;
  ptoS: number;
  ptoD: number;
  ptoE: number;
  roe: number;
  roa: number;
}
export type SymbolTradingInfo = {
  Isin: string;
  Name: string;
  marketCapital: number;
  ownershipChangePercentage: number;
  maximumCashFlow: number;
  individualBuyPerCapita: number;
  customerPowerByFormula: number;
  individualSellCapital: number;
  individualBuyCapital: number;
  corporationSellCapital: number;
  corporationBuyCapital: number;
  stockPositiveCount: number;
  stockNegativeCount: number;
  stockCount: number;
};
export type TPost = {
  // uri: string;
  id: string;
  title: string;
  image: string;
  // publisher: string;
  publishDateTime: string;
  source: string;
  sourceUrl: string;
  instruments?: string[];
  lead: string;
};
export type TPostByCategory = {
  categoryId: number;
  subCategoryId: number;
  data: TPost[];
};
export type TIndustryDetailsBaseInfoResponse = {
  isin: string;
  name: string;
  filters: CoGroupFilters;
  topInfo: TopInfo;
  overView: Omit<TOverView, 'instrumentIsin'> & { isin: string };
  trend: TrendChartProps;
  furtherInfo: FurtherInfo;
  scale: Scale;
  symbolTradingInfo: SymbolTradingInfo;
};
export type IndustryAdditionalData = {
  news: TPostByCategory;
  analysis: TPostByCategory;
  individualBuyMinusSell: TOverViewTabsData;
  customerPower: TOverViewTabsData;
  tradeCapita: TOverViewTabsData;
  maximumCashFlow: TOverViewTabsData;
  suspiciousValue: TOverViewTabsData;
  ownershipChange: TOverViewTabsData;
  coGroupInstruments: CoGroupsInstrument;
};

type CoGroupFilters = {
  id: string;
  value: string | null;
}[];
export interface coGroupItem {
  instrumentIsin: string;
  icon?: string;
  marketPositionColor: string;
  marketPositionName?: string;
  pageUrl?: string;
  symbol: string;
  lowThresholdPercent?: number;
  highThresholdPercent?: number;
  maximumCashFlow: number;
  closingPriceTodayChangePercent: number;
  closingPriceToday: number;
  closingPriceYesterday: number;
  lastPriceChangePercent: number;
  lastPrice: number;
  customerPower?: number;
  tradeCapital: number;
  tradeQuantity: number;
  pToEGroup?: number;
  todayLastPrice: string[];
}
export interface CoGroupsInstrument {
  filter: CoGroupFilters;
  coGroupIsins: coGroupItem[];
  groupId: number;
  columnId: number;
}
export type Return = {
  industry: [
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
  ];

  bourse: [
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
  ];
  faraBourse: [
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
  ];
};
export type TechnicalState = {
  value?: number;
  buyValue?: number;
  sellValue?: number;
  neutralValue?: number;
  action: IndicatorAction;
  tooltip: string;
};
export enum IndicatorAction {
  StrongSell = -2,
  Sell = -1,
  Buy = 1,
  StrongBuy = 2,
  neutral = 0,
}
export type IndicatorItem = {
  tooltip: string | null;
  title: string;
  studyType?: string;
  studyParams?: any;
  value: number;
  action: IndicatorAction;
  id: number;
};
export type IndicatorRange = {
  summary: TechnicalState;
  movingAverageState: TechnicalState;
  oscillatorState: TechnicalState;
  oscillators: IndicatorItem[] | null;
  movingAverages: IndicatorItem[] | null;
};
export type PivotItem = {
  model: string;
  classic: number | null;
  fibonacci: number | null;
  woodie: number | null;
  camarilla: number | null;
  dm: number | null;
};
export type TechnicalIndicatorResponse = {
  indicators: {
    oneDay: IndicatorRange | null;
    oneWeek: IndicatorRange | null;
    oneMonth: IndicatorRange | null;
  };
  pivots: {
    lastMonth: PivotItem[] | null;
    lastSeason: PivotItem[] | null;
    lastYear: PivotItem[] | null;
  };
};
