import { BasicFundData } from 'modules/Fund/Shared/Models';
import { TColumnChartData } from 'modules/MarketOverview/models';
import { TPost } from 'modules/Shared/Models/Posts';
import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import { ApexDateValue } from '../Shared/Models';

interface KeyValue {
  key: string;
  value: number;
}
export type TIndexAffetItem = {
  instrumentIsin: string;
  icon?: string;
  pageUrl?: string;
  symbol: string;
  lastPrice?: number | null;
  lastPriceChangePercent?: number | null;
  affect?: number | null;
};
export type TBourseLastState = {
  last?: number | null;
  changePercent?: number | null;
  change?: number | null;
};
export type TFundItem = BasicFundData & {
  additionalFundType?: string;
  isComingSoon: boolean;
  belongToAgah: boolean;
  nationalCode: string;
};
export interface IFunds {
  daramadSabet: TFundItem[];
  kalayi: TFundItem[];
  sahami: TFundItem[];
  sarmayeGozari: TFundItem[];
  homayAllAssetsListAsKeyValue: KeyValue[];
}
export type TStrategies = {
  id: number;
  title: string;
  imageUrl: string;
  preDefinedValues: TPreDefinedValue[];
};
export type THomeResponse = {
  cashFlow?: number | null;
  individualSellValue?: number | null;
  individualBuyValue?: number | null;
  bourseIndexToday?: TBourseLastState;
  topIndexAffects?: TIndexAffetItem[];
  funds: IFunds;
  strategies: TStrategies[];
};
export type TNetStockInOutCashFlowItem = {
  pageUrl?: string | null;
  value: number;
  instrumentIsin: string;
  symbol?: string | null;
};
export type TSuspiciouseItem = {
  tradeQuantity: number;
  value: number;
  pageUrl?: string;
  instrumentIsin: string;
  symbol?: string;
};
export type TSellBuyQueueItem = {
  date: number;
  sell: number;
  buy: number;
};
type TResponseSellBuyQueueItem = [string, number, number];
export type TStockMarketView = {
  normalMarketCashFlow?: string[];
  stockCashFlow?: TNetStockInOutCashFlowItem[];
  sellBuyQueueHistory?:TResponseSellBuyQueueItem[],
  suspicious?: TSuspiciouseItem[];
};
export type TFormattedStockMarketView = {
  netInOutCashFlow: { date: number; value: number }[];
  mostNetInOutCashFlow: TColumnChartData[];
  numberOfBuySellQueue?: {
    data?: TSellBuyQueueItem[];
    lastSell?: number;
    lastBuy?: number;
  };
  suspicious?: TSuspiciouseItem[];
};
export type TGlobalPricesItem = {
  icon: string;
  nameFa: string;
  symbol: string;
  name: string;
  code: string;
  closingPrice: number;
  dateTime: string;
  priceChange: number;
  priceChangePercent: number;
};

export interface IGlobalPrices {
  metals: TGlobalPricesItem[];
  baseMetals: TGlobalPricesItem[];
  coins: TGlobalPricesItem[];
  currencies: TGlobalPricesItem[];
  energies: TGlobalPricesItem[];
  cryptos: TGlobalPricesItem[];
}
export type THistorical = KeyValue[];
export type THomeContext = {
  bourseIndexToday?: TBourseLastState;
  cashFlow?: number | null;
  individualSellValue?: number | null;
  individualBuyValue?: number | null;
  strategies: TStrategies[];
};
export interface IFunds {
  daramadSabet: TFundItem[];
  kalayi: TFundItem[];
  sahami: TFundItem[];
  sarmayeGozari: TFundItem[];
  homayAllAssetsListAsKeyValue: KeyValue[];
}
export type TFundsInvestment = {
  sarmayeGozari?: TFundItem[];
  funds?: IFunds;
  aggregationTrades?: {
    daramadSabet?: string[];
    kalayi?: string[];
    sahami?: string[];
  };
};
export type TFormattedFundsInvestment = {
  sarmayeGozari?: TFundItem[];
  funds?: IFunds;
  aggregationTrades?: {
    key: string;
    title: string;
    data: { date: number; value: number }[];
  }[];
};
export enum FundsTypeEnum {
  stockType = 'sahami',
  fixedIncome = 'daramadSabet',
  commodity = 'kalayi',
}
export enum TRange {
  oneMonth = '0',
  oneYear = '1',
}
export enum TMarket {
  bource = '0',
  otc = '1',
  equalWeightIndex = '2',
}
export type TIndexItem = ApexDateValue & {
  valueChange: number;
  percentageChange: number;
};
export type TNewsHomeSection = {
  categoryName: string;
  categoryId: number;
  subCategoryId: number;
  data: TPost[];
};
