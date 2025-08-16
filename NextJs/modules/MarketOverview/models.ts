import {
  TIndexDataArray,
  TIndexDataDaily,
  TIndexDataValueDate,
} from 'modules/Shared/Models/IndexAreaSplineCharts';
import { EffectOnIndex } from '../Shared/Models';

export enum MarketEnum {
  'stocks' = 'stocks',
  'funds' = 'funds',
  'industry' = 'industry',
  'option' = 'option'
}

export type TColumnChartData = {
  value: number;
  pageUrl: string;
  symbol: string;
  instrumentIsin?: string;
  fundType?: string;
};
export type ColumnChartIndustryData = {
  value: number;
  pageUrl: string;
  key: string;
  isin?: string;
};

type ChartTopStockHolders = TColumnChartData & {
  count: number;
  tradeCapital: number;
  tradeQuantity: number;
};

type TopTradesSuspicious = TColumnChartData & {
  tradeQuantity: number;
  volumeAvg30Days: number;
};

export type DisclosureEvents = {
  pageUrl: string;
  symbol: string;
  title: string;
  disclosureType: string;
  icon?: string;
  codalUrl: string;
  instrumentIsin: string;
  marketPositionColor: string;
  publishTime: Date;
  isOpen: boolean;
  traceNo: number;
  marketPositionName?: string;
};
export type TUpComingEvent = {
  isin: string;
  symbol: string;
  icon: string;
  sessionTime: string;
  title: string;
  url: string;
  isOpen: boolean;
};

type TabChart = {
  daramadSabet: TColumnChartData[];
  sahami: TColumnChartData[];
  kalayi: TColumnChartData[];
  gold: TColumnChartData[];
  sayer: TColumnChartData[];
};

export interface IAffectIndustry {
  changePercentageRelativeToPreviousDay: number;
  isin: string;
  name: string;
  scaleTitle: string;
  technical: string;
  technicalId: number;
  count: number;
  positiveCount: number;
  negativeCount: number;
  pageUrl: string;
}
export interface ICandleData {
  date: number;
  open: number;
  hight: number;
  low: number;
  close: number;
  ValueLine?: number;
}
export interface IRatioValues {
  key: string;
  isin: string;
  pageUrl: string;
  ptoE: number;
  ptoS: number;
  ptoB: number;
  ptoD: number;
  roe: number;
  roa: number;
  percentageOfLastProfit: number;
  opMargin: number;
  npMargin: number;
  gpMargin: number;
}

// SellBuyQueue section
export interface ISellBuyQueue {
  queueHistory: IQueueHistory;
  largeBuy: IItemList[];
  largeSell: IItemList[];
  mediumBuy: IItemList[];
  mediumSell: IItemList[];
  smallBuy: IItemList[];
  smallSell: IItemList[];
}

export interface IItemList {
  volume: number;
  value: number;
  instrumentIsin: string;
  pageUrl: string;
  closingPriceTodayChangePercent: number;
  lastPriceChangePercent: number;
  lastPrice: number;
  symbol: string;
  tradeCapital: number,
}
export type IAllInQueueCounts = Array<
  [string, number, number, number, number, number, number] // [date,largeBuy,largeSell,mediumBuy,mediumSell,smallBuy,smallSell]
>;
export interface IQueueHistory {
  allInQueueCountsByScale: IAllInQueueCounts;
  lastState: ILastState;
}

export interface ILastState {
  dateTime: Date;
  largeBuy: number;
  largeSell: number;
  mediumBuy: number;
  mediumSell: number;
  smallBuy: number;
  smallSell: number;
}

export interface ISymbolPositiveNegatineLegend {
  from?: number;
  to?: number;
  color: string;
  title: string;
}

export interface ISymbolPositiveNegatineCounts {
  legend: ISymbolPositiveNegatineLegend[];
  data: [string, number, number, number, number, number][] | null;
}

export type TOverViewStocks = {
  isPreOpening: boolean;
  totalTradeValue?: number;
  bourseIndexAffects: EffectOnIndex[] | null;
  faraBourseIndexAffects: EffectOnIndex[] | null;
  instrumentCashFlow: TColumnChartData[];
  fundCashFlow: (Omit<TColumnChartData, "instrumentIsin"> & { nationalCode: string })[];
  normalMarketCashFlow: string[];
  bourseIndexCandle: string[];
  return: TColumnChartData[];
  topTradesCapital: TColumnChartData[];
  topTradesQuantity: TColumnChartData[];
  topTradesSuspicious: TopTradesSuspicious[];
  stockHolders: ChartTopStockHolders[];
};

export interface IOverViewStocksAdditional {
  isPreOpening: boolean;
  customerPowers: TColumnChartData[];
  individualBuyMinusSellCapitals: TColumnChartData[];
  individualPerCapitas: TColumnChartData[];
  disclosureEvents: DisclosureEvents[];
  upComingEvent: TUpComingEvent[];
}

export interface CustomerPower {
  value: number;
  instrumentIsin: string;
  symbol: string;
  pageUrl?: string;
}

export type TOverViewStockResponse = TOverViewStocks & {
  bourse?: TIndexDataDaily;
  faraBourse?: TIndexDataDaily;
  hamVazn?: TIndexDataDaily;
};
export type TOverViewStockResponseMonthly = TOverViewStocks & {
  bourse?: TIndexDataArray;
  faraBourse?: TIndexDataArray;
  hamVazn?: TIndexDataArray;
};
export type TOverViewStockResult = TOverViewStocks & {
  bourseIndex: TIndexDataValueDate;
  faraBourseIndex: TIndexDataValueDate;
  hamVaznIndex: TIndexDataValueDate;
};
export type TOverViewFunds = {
  isMarketOpen: boolean;
  aggregationTrade: {
    daramadSabet: string[];
    sahami: string[];
    kalayi: string[];
  };
  fundCashFlow: (Omit<TColumnChartData, "instrumentIsin"> & { nationalCode: string })[];
  instrumentCashFlow: TColumnChartData[];
  return: TabChart;
  tradesCapital: TabChart;
  customerPowers: TColumnChartData[];
  individualBuyMinusSellCapitals: TColumnChartData[];
  individualPerCapitas: TColumnChartData[];
};
export type TOverViewIndustry = {
  isMarketOpen: boolean;
  affect: IAffectIndustry[];
  candle: { key: string; value: string[] }[];
  industryCashFlow: ColumnChartIndustryData[];
  // individualBuyPerCapita: TColumnChartData[];
  topTotalTradeValue: ColumnChartIndustryData[];
  returnOf1DaysAgo: ColumnChartIndustryData[];
  // customerPowers: TColumnChartData[];
  // individualBuyMinusSellCapitals: TColumnChartData[];
  // lastRatioValues: IRatioValues[];
};
export type TOverViewOption = {} // update later

export interface IOverViewIndustryAdditonal {
  affect: any[];
  candle: any[];
  industryCashFlow: any[];
  individualBuyPerCapita: ColumnChartIndustryData[];
  topTotalTradeValue: any[];
  returnOf1DaysAgo: any[];
  customerPowers: ColumnChartIndustryData[];
  individualBuyMinusSellCapitals: ColumnChartIndustryData[];
  lastRatioValues: IRatioValues[];
}
export interface IMarketOptionsOverviewAdditional {
  tradeCapital: {
    buy: TradeItem[];
    sell: TradeItem[];
    instrument: {
      symbol: string;
      pageUrl: string;
      buySum: number;
      sellSum: number;
    }[];
  };
  openPosition: {
    buy: TradeItem[];
    sell: TradeItem[];
    instrument: {
      symbol: string;
      pageUrl: string;
      value: number;
      diffPercentage: number;
    }[];
  };
  tradeQuantity: {
    buy: TradeItem[];
    sell: TradeItem[];
    instrument: TradeItem[];
  };
  suspiciousValue: TradeItem[];
}
type TopenPosition = {
  symbol: string;
  pageUrl: string;
  value: number;
  diffPercentage: number;
};
export type TradeItem = {
  optionName: string;
  pageUrl: string;
  value: number;
  tradeQuantity?: number;
  diffPercentage?:number;
};


export type TConditionalOverviewType =
  | TOverViewStocks
  | TOverViewFunds
  | TOverViewIndustry;


