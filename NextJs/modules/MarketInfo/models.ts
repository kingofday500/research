import { ColDef } from 'ag-grid-community';
import { BasicFundData } from 'modules/Fund/Shared/Models';

export enum ObjectTabsEnum {
  stocks = 'stocks',
  fund = 'fund',
  industry = 'industry',
  option = 'option',
}
export type TMarketInfoItem = Omit<BasicFundData, 'symbol'> & {
  nationalCode: string | null;
  instrumentIsin: string | null;
  lastPriceChangePercent: number | null;
  lastPrice: number | null;
  tradeQuantity: number | null;
  tradeCapital?: number | null;
  closingPriceTodayChangePercent: number | null;
  closingPriceToday: number | null;
  maximumCashFlow: number | null;
  individualBuyMinusSellPerCapital?: number | null;
  individualBuyPerCapita?: number | null;
  individualSellPerCapita?: number | null;
  customerPowerByFormula?: number | null;
  marketPositionColor: string;
};
export type TMarketInfoFundItem = TMarketInfoItem & {
  fundTypeCode: string;
  isComingSoon: boolean;
  week: number | null;
  month: number | null;
  threeMonth: number | null;
  sixMonth: number | null;
  year: number | null;
  threeYear: number | null;
  nav: number | null;
  isImportantType: boolean;
};
export type TMarketInfoSymbolItem = TMarketInfoItem & {
  floatingStockCapital: number | null;
  floatingStocksPercent: number | null;
  marketCapital: number | null;
  marketName: string | null;
  affect: number | null;
  returnOf30DaysAgo: number | null;
  returnOf7DaysAgo: number | null;
  returnOf90DaysAgo: number | null;
  returnOf180DaysAgo: number | null;
  returnOf365DaysAgo: number | null;
  returnOf3YearsAgo: number | null;
  ownershipChangePercentage: number | null;
  suspiciousValue: number | null;
  queueValue: number | null;
  queueVolume: number | null;
  queueType: boolean | null;
};
export type TMarketInfoIndutryItem = {
  isin: string;
  pageUrl: string;
  name: string;
  technical: string;
  technicalId: string;
  scaleTitle: string;
  tradeCapital: number;
  tradeQuantity: number;
  marketCapital: number;
  stockCount: number;
  stockPositiveCount: number;
  stockNegativeCount: number;
  returnOf7DaysAgo: number;
  returnOf30DaysAgo: number;
  returnOf90DaysAgo: number;
  returnOf180DaysAgo: number;
  returnOf365DaysAgo: number;
  returnOf3YearsAgo: number;
  cashFlow: number;
  buyPerCapita: number;
  sellPerCapita: number;
  customerPowers: number;
  individualBuyMinusSellCapitals: number;
};
export type BaseItem = {
  tradeCapital: number;
  tradeQuantity: number;
  isin: string;
  icon: string;
  pageUrl: string;
  categoryType: string;
};

export type TMarketInfoOptions = {
  optionName: string;
  lastPrice: number;
  lastPriceChangePercent: number;
  strikePrice: number;
  openPosition: number;
  differencePercentage: number;
  endDate: string;
  suspiciousValue: number;
  optionType: number;
  isSuspiciousValue: boolean;
};

export type TMarketInfoInstrument = {
  symbol: string;
  buyOpenPosition: number;
  sellOpenPosition: number;
  buyOpenPositionPercentage: number;
  sellOpenPositionPercentage: number;
};
export type TMarketInfoOptionItem = {
  options: (TMarketInfoOptions & BaseItem)[];
  instruments: (TMarketInfoInstrument & BaseItem)[];
};
export type TMarketInfoOptionItemResult = BaseItem &
  Partial<TMarketInfoInstrument & TMarketInfoOptions>;

// export type TMarketInfoInstrument = {
//   tradeQuantity: number;
//   isin: string;
//   buyOpenPosition: number;
//   tradeCapital: number;
//   icon: string;
//   sellOpenPosition: number;
//   symbol: string;
//   pageUrl: string;
//   categoryType: string;
// };

// export type TMarketInfoOptions = {
//   optionName: string;
//   tradeCapital: number | null;
//   lastPrice: number | null;
//   lastPriceChangePercent: number | null;
//   strikePrice: number;
//   tradeQuantity: number | null;
//   openPosition: number | null;
//   differencePercentage: number | null;
//   endDate: string;
//   suspiciousValue: number | null;
//   isin: string | null;
//   optionType: string;
//   isSuspiciousValue: boolean;
//   icon: string;
//   pageUrl: string;
//   categoryType: string;
// };

export type TConditionalMarketType =
  | TMarketInfoSymbolItem[]
  | TMarketInfoFundItem[]
  | TMarketInfoIndutryItem[]
  | TMarketInfoOptionItem[];
export type TMarketInfoPage = {
  items: TConditionalMarketType;
  isBot: boolean;
};
export type TMarketInfoTab = {
  key: string;
  title?: string;
  columns?: ColDef[];
  sortBy?: string;
  children?: TMarketInfoTab[];
};
