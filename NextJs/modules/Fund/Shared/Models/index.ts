import {
  ApexDateValue,
  BestLimitResponse,
  ChartRangeType,
  TMarketTimeLine,
  TOverView,
  TStatus,
} from 'modules/Shared/Models';
import { TrendChartProps } from 'modules/Shared/Models/Trends';
export type Boundry = { min: null | number; max: null | number };
export type KeyValue = {
  key: string;
  value: number;
};
export type Dictionary = {
  pageTitle: string;
  pageDescription: string;
};
export type TOperationItem = {
  month: number | null;
  threeMonth: number | null;
  sixMonth: number | null;
  year: number | null;
  threeYear: number | null;
  fiveYear: number | null;
  allTime: number | null;
  tenYear: number | null;
  week: number | null;
};
export type OperationTrend = {
  fund: TOperationItem;
  stock: TOperationItem;
  index: TOperationItem;
};

export interface PriceTrendResult {
  date: number;
  sellNavPerShare: number | null;
  purchaseNavPerShare: number | null;
  finalPrice: number | null;
  statisticalPrice: number | null;
  unitDecomposition: number | null;
  profitSharing: number | null;
}
export interface ReturnsTrendResult {
  date: number;
  fund: number | null;
  totalIndex: number | null;
  symbol: number | null;
}
export interface ProfitSharingEntry {
  fund: [number, number, number, number][];
  coGroup: [number, number, number, number][];
}
export type ProfitSharingItem = {
  date: number;
  value: number | null;
  effectPercent: number | null;
  yearlyPercent: number | null;
};
export interface ProfitSharingResult {
  fund: ProfitSharingItem[];
  coGroup: ProfitSharingItem[];
}
export type BasicFundData = {
  icon: string;
  name: string;
  nickName: string;
  fundType: string;
  pageUrl: string;
  isEtf: boolean;
  symbol: string | null;
};
export interface TOperation {
  fundDate: string;
  activityStartDate: string;
}
export interface ITrends extends TrendChartProps {
  isProfitSharingAtAll?: boolean;
}
export interface Summary {
  manager: string;
  dividendIntervalPeriod: number;
  nav: number;
  activityStartDate: string;
  /**
   * @deprecated Use {@link Summary.instrumentIsIn} instead.
   */
  instrumentIsin: string;
}
export interface FurtherInfo {
  purchaseNavPerShare: number;
  sellNavPerShare: number;
  statisticalNavPerShare: number;
  sellStatisticalNavDifferencePercent: number;
  totalNumberOfInvestmentUnits: number;
  completedCapacityPercent: number;
  assetDate: string;
  baseIndustry: string;
  baseCommodityName: string;
  indexName: string;
  lastProfitDate: string;
  unitProfitYearly: number;
  unitProfitEfficient: number;
  unitProfit: number;
  profitsContinuationsStatus: boolean;
  remainingInvestmentCapacity: number;
  investmentManagers: string;
  trustee: string;
  auditor: string;
  marketing: string;
  webSite: string;

  // Boolean For check show or hide
  purchaseNavPerShareVisible: boolean;
  sellNavPerShareVisible: boolean;
  totalNumberOfInvestmentUnitsVisible: boolean;
  completedCapacityPercentVisible: boolean;
  baseIndustryVisible: boolean;
  baseCommodityNameVisible: boolean;
  statisticalNavPerShareVisible: boolean;
  sellStatisticalNavDifferencePercentVisible: boolean;
  indexNameVisible: boolean;
  lastProfitDateVisible: boolean;
  unitProfitYearlyVisible: boolean;
  unitProfitEfficientVisible: boolean;
  unitProfitVisible: boolean;
  profitsContinuationsStatusVisible: boolean;
  remainingInvestmentCapacityVisible: boolean;
  marketingVisible: boolean;
}
export interface TCombination {
  industryStructure5MostAsKeyValue: KeyValue[];
  allAssetsListAsKeyValue: KeyValue[];
  premiumOwnersAsKeyValue: KeyValue[];
}
export interface CombinationEtf extends TCombination {
  lastStockHoldersAsKeyValue: KeyValue[];
}

export interface CombinationMutual extends TCombination {
  individualCorporationAsKeyValue: KeyValue[];
}

export type SymbolTradingInfo = {
  symbol: string;
  tsetmcURL: string;
  codalUrl: string;
  highestPrice: number;
  instrumentIsin: string;
  lowestPrice: number;
  closingPriceYesterday: number;
  highPriceThreshold: number;
  lowPriceThreshold: number;
  individualSellCapital: number;
  corporationSellCapital: number;
  individualBuyCapital: number;
  corporationBuyCapital: number;
  individualBuyCount: number;
  corporationBuyCount: number;
  corporationSellCount: number;
  corporationSellQuantity: number;
  corporationBuyQuantity: number;
  individualSellCount: number;
  tradeQuantity: number;
  individualSellQuantity: number;
  individualBuyQuantity: number;
  tradeCount: number;
  tradeCapital: number;
  bubbleLive: number;
  maximumCashFlow: number;
  individualBuyPerCapita: number;
  customerPowerByFormula: number;
  individualBuyMinusSellPerCapital: number;
  /**
   * @deprecated Use {@link SymbolTradingInfo.closingPriceToday} instead.
   */
  closingPriceToday: number;
  /**
   * @deprecated Use {@link SymbolTradingInfo.sellNavPerShareLive} instead.
   */
  sellNavPerShareLive: number;
  /**
   * @deprecated Use {@link SymbolTradingInfo.sellNavPerShareLiveUpdateDateTime} instead.
   */
  sellNavPerShareLiveUpdateDateTime: string;
} & BestLimitResponse;

export interface TopInfoEtf extends Omit<BasicFundData, 'isEtf'> {
  status: TStatus;
  codalUrl: string;
  dateTime: string;
  sellNavPerShareLive: number;
  sellNavPerShareLiveUpdateDateTime: string;
  bubbleLive: number;
  instrumentIsin: string;
  lastPriceChangePercent: number;
  dividendIntervalPeriod: number;
  lastPrice: number;
  closingPriceToday: number;
  closingPriceTodayChangePercent: number;
  tradeCapital: number;
  timeTable: TMarketTimeLine;
  tsetmcURL: string;
  buyUrl: string;
}
export type TFundBaseInfoAdditional = {
  combination: CombinationEtf;
  furtherInfo: FurtherInfo;
};
export type EtfBaseInfoResponse = {
  nationalCode: string;
  isComingSoon: boolean;
  icon: string;
  instrumentIsin: string;
  name: string;
  topInfo: TopInfoEtf;
  symbolTradingInfo: SymbolTradingInfo;
  summary: Summary;
  trends: ITrends;
  overView: TOverView;
  operation: TOperation;
};

export interface TopInfoMutual extends Omit<BasicFundData, 'symbol'> {
  purchaseNavPerShare: number;
  assetDate: string;
  dividendIntervalPeriod: string;
  nav: number;
  sellStatisticalNavDifferencePercent: number;
  buyUrl: string;
}

export type MutualBaseInfoResponse = {
  nationalCode: string;
  isComingSoon: boolean;
  icon: string;
  instrumentIsin: string;
  name: string;
  topInfo: TopInfoMutual;
  operation: TOperation;
  trends: ITrends;
  summary: Summary;
  furtherInfo: FurtherInfo;
  combination: CombinationMutual;
};
export type TrendFilterProps = {
  dates: [null | Date, null | Date];
  range: ChartRangeType | null;
};
type value = number | null;
export type FundReturnsEntry =
  | [number, value, value]
  | [number, value, value, value];
export type FundPriceTrendEntry =
  | [number, value, value, value, value, value]
  | [number, value, value, value, value, value, value];
export type FundNetCashFlowTrendEntry = [number, value];
export type FundNetCashFlowTrendResult = {
  date: number;
  value: number | null;
};
export type CashFlowWithAUM = ApexDateValue & {
  aum: number | null;
  sum?: number | null;
};
export * from './leverage';
export * from './screener';
export * from './trends';

