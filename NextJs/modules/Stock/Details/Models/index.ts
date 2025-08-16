import { ITrends } from 'modules/Fund/Shared/Models';
import { BestLimitResponse, TStatus } from 'modules/Shared/Models';
import { TPostByCategory } from 'modules/Shared/Models/Posts';
export * from './TechnicalState';
export * from './TradeHistory';

export enum TabOptionEnum {
  'stock' = 'stock',
  'option' = 'option',
}
export interface BestLimit {
  rowPlace: number;
  buyQuantity: number;
  buyNumber: number;
  buyPrice: number;
  sellPrice: number;
  sellNumber: number;
  sellQuantity: number;
}

export interface TimeTable {
  preOpening: string;
  continuousTrading: string;
  endOfConsultation: string;
}
export interface TopInfo {
  instrumentIsin: string;
  marketPositionColor: string;
  icon: string;
  symbol: string;
  marketName: string;
  marketPositionName: string;
  status: TStatus;
  lastPrice: number;
  lastPriceChangePercent: number;
  closingPriceToday: number;
  closingPriceTodayChangePercent: number;
  tradeQuantity: number;
  tradeCapital: number;
  isSuspiciousValue: boolean;
  timeTable: TimeTable;
  affect: number;
  companyName: string;
  tsetmcURL: string;
  codalUrl: string;
  upComingEvent: string;
  buyUrl?: string;
}
export interface IoptionsTopInfo extends TopInfo {
  optionTradeCapital: number;
  instrumentTradeCapital: number;
  optionSumOfOpenPositions: number;
}

export interface TodayTechnicalState {
  action: number;
  value: number;
  buyValue: number;
  sellValue: number;
  neutralValue: number;
}

export interface Returns {
  instrument: Instrument;
}

export interface Instrument {
  week: number;
  month: number;
  threeMonth: number;
  sixMonth: number;
  year: number;
  threeYear: number;
}

export interface MovingAverageState {
  action: number;
  value: number;
  buyValue: number;
  sellValue: number;
  neutralValue: number;
}

export interface OscillatorState {
  action: number;
  value: number;
  buyValue: number;
  sellValue: number;
  neutralValue: number;
}

export interface MovingAverage {
  tooltip: string;
  title: string;
  valueAll: number[];
  value: number;
  action: number;
}

export interface Oscillator {
  tooltip: string;
  title: string;
  valueAll: number[];
  value: number;
  action: number;
}
export type SymbolTradingInfo = {
  instrumentIsin: string;
  symbol: string;
  tsetmcURL: string;
  codalUrl: string;
  marketCapital: number;
  tradeCount: number;
  highestPrice: number;
  lowestPrice: number;
  closingPriceYesterday: number;
  corporationSellCapital: number;
  corporationBuyCount: number;
  corporationSellQuantity: number;
  corporationBuyQuantity: number;
  corporationSellCount: number;
  corporationBuyCapital: number;
  ownershipChangePercentage: number;
  maximumCashFlow: number;
  customerPowerByFormula: number;
  highPriceThreshold: number;
  lowPriceThreshold: number;
  individualBuyPerCapita: number;
  individualBuyCapital: number;
  individualSellCapital: number;
  individualSellCount: number;
  individualSellQuantity: number;
  individualBuyQuantity: number;
  individualBuyCount: number;
  individualBuyMinusSellPerCapital: number;
} & BestLimitResponse;

export interface StockMessages {
  isin: string;
  description: string;
  title: string;
  publishTime: string;
  url: string;
}

export interface IDisclosures {
  title: string;
  publishTime: string;
  codalUrl: string;
  disclosureType: string;
}
export interface EarningApproval {
  amount: number;
  percentage: number;
  earningTypeCode: string;
  earningTypeName: string;
}
export interface ICapitalChangeEvent {
  registerDate: string;
  earningApprovals: EarningApproval[];
  capitalValuePercentage: number;
  capitalValue: number;
  updateDatetime: string;
  url: string;
}
type StockHolderList = {
  name: string;
  percent: number;
  code: string;
  count: number | null;
};
type stockHolderChangeList = {
  name: string;
  percent: number;
  count: number | null;
  changeAmount: number | null;
};
export interface IStockHolders {
  changeDate: string;
  stockHolderList: StockHolderList[];
  stockHolderChangeList: stockHolderChangeList[];
}
export interface IIntroCompany {
  industryName: string;
  siteUrl: number;
  email: string;
  phoneNumber: number;
  manager: number;
  address: string;
  fiscalYear: string;
  ceo: string;
  webSite: string;
  capital: number;
  companyActivitySubjectDescription: string;
  activitySubjectName: string;
  activitySubjectCode: string;
  name: string;
}
export interface IBoardAuditors {
  newBoardMemberName: string;
  hasDuty: string;
  agentBoardMemberName: string;
  position: string;
  positionEnum: number;
  degree: string;
}
export type TCashProfits = {
  dateTime: string | null;
  fiscalYear: string | null;
  dividendPercentage: number | null;
  earningsPerShareAfterTax: number | null;
  dividendPerShare: number | null;
  url: number | null;
};

type CoGroupFilters = {
  id: string;
  value: string | null;
}[];
interface coGroupItem {
  instrumentIsin: string;
  icon?: string;
  marketPositionColor: string;
  marketPositionName: string;
  symbol: string;
  lowThresholdPercent?: number;
  highThresholdPercent?: number;
  maximumCashFlow?: number;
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
  isSuspiciousValue: number;
}
export interface CoGroupsInstrument {
  sectorName: string;
  filters: CoGroupFilters;
  coGroups: coGroupItem[];
}
export interface ICompany {
  stockHolders: IStockHolders;
  introCompany: IIntroCompany;
  boardAuditors: IBoardAuditors[];
}
export interface IEventSection {
  stockMessages: StockMessages[];
  disclosures: IDisclosures[];
  cashProfits: TCashProfits[];
  upComingEvent: TUpComingEvent;
  capitalChanges: ICapitalChangeEvent[];
  dividendPayoutSchedules: IDividendPayoutSchedules;
}
export interface Scale {
  scaleTitle: string;
  instrumentOfIndustryPercentage: number;
}
export interface FurtherInfo {
  baseVolume: number;
  stocksCount: number;
  floatingStocksPercent: number;
  capitalAvg7Days: number;
  capitalAvg30Days: number;
  capitalAvg90Days: number;
  eps: number;
  pToS: number;
  pToE: number;
  pToEGroup: number;
  volumeAvg7Days: number;
  volumeAvg30Days: number;
  volumeAvg90Days: number;
  pToD: number;
  roa: number;
  roe: number;
  pToB: number;
  opMargin: number;
  npMargin: number;
  gpMargin: number;
}
export interface IDividendPayoutSchedules {
  title: string;
  dateTime: string;
}
export type TUpComingEvent = {
  sessionTime: string;
  title: string;
  url: string;
};

export type StockBaseInfoResponse = {
  instrumentIsin: string;
  hasOption: boolean;
  symbol: string;
  tsetmcURL: string;
  topInfo: TopInfo;
  optionTopInfo?: IoptionsTopInfo;
  optionEndDates?: string[];
  symbolTradingInfo: SymbolTradingInfo;
  scale: Scale;
  trends: ITrends;
  furtherInfo: FurtherInfo;
};

export type StockAdditionalData = {
  events: IEventSection;
  company: ICompany;
  news: TPostByCategory;
  analysis: TPostByCategory;
};
// export type ManipulateSymbolTradingInfo = Omit<SymbolTradingInfo, "bestLimits"> & { bestLimits: BestLimitsResult };

// export type StockBaseInfoResponseResult = Omit<StockBaseInfoResponse, "symbolTradingInfo"> & {
//   symbolTradingInfo: ManipulateSymbolTradingInfo;
// };

export default StockBaseInfoResponse;

export type Return = {
  instrument: [
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
  ];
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
  currency: [
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
  ];
  coin: [
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
    number | null,
  ];
};

export type TShareHolderCode = {
  name: string;
  others: IOtherStock[];
  history: IHistoryEntry[];
};

interface IOtherStock {
  percent: number;
  isin: string;
  symbol: string;
  count: number;
  pageUrl: string;
}

export interface IHistoryEntry {
  date: string;
  percent: number;
  count: number;
}
type value = number | null;

export type StockReturnsEntry =
  | [number, value, value]
  | [number, value, value, value];