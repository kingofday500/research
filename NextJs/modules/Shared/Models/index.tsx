import { TodayTechnicalState } from 'modules/Stock/Details/Models';

export type Response<T> = Partial<PageProps> & {
  data: T | null;
  isSuccess: boolean;
  errorMessage: string | null;
};
export type Option = {
  key: any; //id
  value: string; //title
  disabled?: boolean
};
export type DateValue = {
  date: string;
  value: number | null;
};
export type ApexDateValue = {
  date: number;
  value: number | null;
};
export type KeyValue = {
  Key: string;
  Value: any;
};
export enum SortType {
  asc = 1,
  desc = -1,
  none = 0,
}
export type EffectOnIndex = {
  icon: string;
  symbol: string;
  instrumentIsin: string;
  nationalCode?: string | null;
  name: string | null;
  lastPriceChangePercent: number | null;
  lastPrice: number | null;
  affect: number | null;
  marketPositionColor: string;
};
export type SymbolData = {
  icon: string;
  symbol: string;
  instrumentIsin: string;
  nationalCode?: string | null;
  name: string | null;
  lastPriceChangePercent: number | null;
  lastPrice: number | null;
};
export type CashItem = {
  symbol: string | null;
  icon: string | null;
  nationalCode?: string;
  name: string | null;
  netFlow: number | null;
  lastPrice: number | null;
  lastPriceChangePercent: number | null;
  instrumentIsin?: string;
};
export type Theme = 'light' | 'dark';
export enum ChartRangeType {
  OneDay = 'oneDay',
  OneWeek = 'oneWeekNumeric',
  OneMonth = 'oneMonthNumeric',
  ThreeMonths = 'threeMonthNumeric',
  SixMonths = 'sixMonthNumeric',
  NineMonths = 'nineMonths',
  OneYear = 'oneYearNumeric',
  ThreeYears = 'threeYearNumeric',
  FiveYears = 'fiveYears',
  SevenYears = 'sevenYears',
  TenYears = 'tenYears',
  All = 'all',
}
// export type DateOnly = {
//   year: number;
//   month: number;
//   day: number;
// };
export type SitemapEntry = {
  loc: string;
  lastMod: string;
};
export type FundDetailsSitemapEntry = {
  pageUrl: string;
};
export type StockDetailsSitemapEntry = {
  isin: string | null;
  name: string;
};
export type PageProps = {
  pageProps: {
    pageTitle: string | null;
    pageDescription: string | null;
    pageCanonicalUrl: string | null;
  };
};
export type BriefCard = {
  category: string;
  title: string;
  date: string;
};
export type TStatus = {
  isOkToTrade: boolean;
  key: string;
  title: string;
  color: 'Green' | 'Red' | 'Orange';
};
export enum Offset {
  all = 0,
  day = 1,
  week = 2,
  month = 3,
  threeMonths = 4,
  sixMonths = 5,
  nineMonths = 6,
  oneYear = 7,
  threeYears = 8,
  sixYears = 9,
  tenYears = 10,
}
interface Fund {
  nationalCode: string;
  name: string;
  icon: string;
  isEtf: boolean;
  isComingSoon: boolean;
}
export interface IReducerAction<T> {
  type: string;
  payload: T;
}
export type OptionsManageNumber = {
  decimalLength?: number;
  decimalLengthToolTip?: number;
  dot?: string;
  suffix?: string;
  separation?: boolean;
  disablePrefix?: boolean;
  inheritColor?: boolean;
  isDefaultRed?: boolean;
  isDefaultGreen?: boolean;
  disableToolTip?: boolean;
  disableConversion?: boolean;
  prefix?: string;
  emptyString?: string;
  addPositiveSign?: boolean;
  separator?: string;
  direction?: 'rtl' | 'ltr';
  tooltipPrefix?: string;
  redGreenColor?: boolean;
  addParentheses?: boolean;
};

export type OptionsPushAnimation = {
  separator?: string;
  dot?: string;
  decimalLength?: number;
  emptyString?: string;
  suffix?: string;
  prefix?: string;
  prefixTooltip?: string;
  addPositiveSign?: boolean;
  hasChevronIcon?: boolean;
  compareWithZero?: boolean;
  disableColor?: boolean;
  hasShadowOnChange?: boolean;
  directionTooltip?: 'top' | 'bottom';
  iconSize?: number;
};
export type ChartBoundry = { min: null | number; max: null | number };

export enum fieldAssetChart {
  otherAssets = 'سایر دارایی ها',
  ShareholdersBelowOnePercent = 'سهامداران زیر 1%',
}
export type TMarketTimeLine = {
  preOpening: string;
  continuousTrading: string;
  endOfConsultation: string;
};
export interface IconProps {
  size?: number;
  className?: string;
  color?: string;
  [key: string]: any;
}
export enum StatusMarketEnum {
  bullMarket = 'bullMarket',
  bearMarket = 'bearMarket',
}
// export type Index = {
//   lastIndex?: number;
//   marketTrend?: StatusMarketEnum;
//   changePercent?: number;
//   changePrice?: number;
//   tradeValue?: number;
//   today?: [string, number | null][];
// };

export interface TBestLimitItem {
  rowPlace: number;
  buyQuantity: number;
  buyNumber: number;
  buyPrice: number;
  sellPrice: number;
  sellNumber: number;
  sellQuantity: number;
}
export interface BestLimitTotal {
  buyTotalQuantity: number;
  sellTotalQuantity: number;
  sellTotalOrders?: number;
  buyTotalOrders?: number;
}
export interface QuoteType {
  count: number;
  price: number;
  quantity: number;
  percentage: number;
  rowPlace: number;
  buyQuantityMode: boolean;
  disable: boolean;
}
export type FiveQuotesType = QuoteType[];
export type BestLimitResponse = {
  bestLimits: TBestLimitItem[];
  bestLimitTotal?: BestLimitTotal;
};
export interface BestLimitsResult {
  data: FiveQuotesType[];
  buyTotalQuantity: number;
  sellTotalQuantity: number;
}

export default IconProps;
export enum PublisherType {
  Instrument = 'Instrument',
  Funds = 'Fund',
  Bonds = 'Bonds',
}
export enum PublisherTypeText {
  Instrument = 'سهم',
  Funds = 'صندوق',
  Bonds = 'اوراق',
}
export type ChartFilterProps = {
  dates: [null | Date, null | Date];
  range: ChartRangeType | null;
};

export type TOverView = {
  closingPriceYesterday: number;
  instrumentIsin: string;
  instrumentReturn1Month: number;
  symbol: string;
  maximumCashFlow: number;
  todayLastPrice: string[];
  todayTechnicalState: TodayTechnicalState;
  highestPrice: number;
  lowestPrice: number;
  indexReturn1Month: number;
  fundReturn1Month: number;
  bourseReturn1Month: number;
  faraBourseReturn1Month: number;
  industryReturn1Month: number;
  hamnoReturn1Month?: number;
  monthlyBubbleTrend: [number, number][];
  cashFlow: string[];
};
export * from './SymbolLiveData';

