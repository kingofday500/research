import { TStatus } from 'modules/Shared/Models';
import { OptionEnum } from 'modules/Shared/Models/option';

export interface BestLimit {
  rowPlace: number;
  buyQuantity: number;
  buyNumber: number;
  buyPrice: number;
  sellPrice: number;
  sellNumber: number;
  sellQuantity: number;
}

export interface BestLimitTotal {
  updateDatetime: string;
  sellTotalQuantity: number;
  buyTotalQuantity: number;
  sellTotalOrders: number;
  buyTotalOrders: number;
}

export interface TradingInfo {
  bestLimits: BestLimit[];
  bestLimitTotal: BestLimitTotal;
  optionName: string;
  tradedQuantity: number;
  tradedCount: number;
  notionalValue: number;
  contractSize: number;
  requiredMargin: number;
  firstMargin: number;
  bepDistance: number;
  bepDistancePercent: number;
  bep: number;
  averageValueMonthly: number;
  averageQuantityMonthly: number;
  customerPower: number;
  individualBuyQuantity: number;
  individualSellQuantity: number;
  corporationBuyQuantity: number;
  corporationSellQuantity: number;
  individualBuyCount: number;
  individualSellCount: number;
  corporationBuyCount: number;
  corporationSellCount: number;
}

export interface FurtherInfo {
  optionName: string;
  instrumentIsin: string;
  symbol: string;
  lastPrice: number;
  lastPriceChangePercent: number;
  closingPriceToday: number;
  closingPriceTodayChangePercent: number;
  tradeCapital: number;
  tradeQuantity: number;
  ownershipChangePercentage: number;
  maximumCashFlow: number;
  customerPower: number;
  closingPriceYesterday: number;
  hightThresholdPercent: number;
  highPriceThreshold: number;
  lowPriceThreshold: number;
  highestPrice: number;
  lowestPrice: number;
  individualBuyQuantity: number;
  individualSellQuantity: number;
  corporationSellQuantity: number;
  corporationBuyQuantity: number;
  individualBuyCount: number;
  individualSellCount: number;
  corporationBuyCount: number;
  corporationSellCount: number;
  averageQuantityMonthly: number;
}

export interface IOptionAdditonalData {
  tradingInfo: TradingInfo;
  furtherInfo: FurtherInfo;
}

export interface ITopInfo {
  icon: string;
  instrumentIsin: string;
  optionName: string;
  marketName: string;
  tsetmcURL: string;
  lastPrice: number;
  lastPriceChangePercent: number;
  closingPriceToday: number;
  closingPriceTodayChangePercent: number;
  tradeQuantity: number;
  tradeCapital: number;
  buyUrl?: string;
  differenceValue: number;
  differencePercentage: number;
  endDate: string;
  optionType: OptionEnum;
  status: TStatus;
  updateTime: string;
  companyName: string;
  strikePrice: number;
}
export interface ITrend {
  beginDate: string;
  endDate?: string;
}
export interface IBshBaseData {
  rateOfReturn: number;
  strikePrice: number;
  dayDiff: number;
  volatility: number;
  lastPrice: number;
}
export interface IBshTableData {
  underlyingAssetPrice:number;
  callDelta: number;
  callGamma: number;
  callTeta: number;
  callVega: number;
  callRho: number;
  putDelta: number;
  putGamma: number;
  putTeta: number;
  putVega: number;
  putRho: number;
}

type TOptionBaseInfoResponse = {
  instrumentIsin: string;
  optionName: string;
  topInfo: ITopInfo;
  trends: ITrend;
  bshBaseData: IBshBaseData;
};
export default TOptionBaseInfoResponse;
