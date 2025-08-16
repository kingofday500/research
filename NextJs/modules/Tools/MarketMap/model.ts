import { Option } from 'modules/Shared/Models';
import { TColumn } from 'modules/Shared/Models/Screener';
export const Market_Capital_Size = 'marketCapital';
export const Instrument_Fund_Type = 'Instrument';
export const Last_Price_Change_Percent_Show_Case = 'lastPriceChangePercent';
export const Type_Category_Id = 20;
export enum ModesEnum {
  heatmap = 'heatmap',
  bubble = 'bubble',
  both = 'both',
}
export type HoveredDataItem = {
  instrumentIsin: string;
  instrumentName: string;
  sectorName: string;
  icon: string | null;
  pageUrl: string | null;
  lastPrice?: number | null;
  lastPriceChangePercent?: number | null;
  closingPriceYesterday?: number | null;
  closingPriceTodayChangePercent?: number | null;
  marketPositionColor?: string;
  alt: string;
};
export type DataItem = HoveredDataItem & {
  color: string;
  bubbleLegend: string;
  industryName: string;
  industryId: string;
  sectorId: string;
  publisherName?: string;
  marketName: string;
  marketId: number;
  tradeCapital?: number | null;
  marketCapital?: number | null;
  tradeQuantity?: number | null;
  closingPriceToday?: number | null;
  type?: string;
  individualSellQuantity?: number | null;
  individualBuyCapital?: number | null;
  individualSellCapital?: number | null;
  individualBuyQuantity?: number | null;
  ptoE?: number | null;
  isFillBaseVolume?: boolean;
  individualBuyPerCapita?: number | null;
  customerPower?: number | null;
  weekReturn?: number | null;
  monthReturn?: number | null;
  sixMonthReturn?: number | null;
  yearReturn?: number | null;
  threeMonthReturn?: number | null;
  individualBuyMinusSellPerCapital?: number | null;
  scaleId?: number | null;
  scaleTitle?: string | null;
  corporationMovement?: number | null;
  normalMarketCashFlow?: number | null;
  pageUrl?: string;
  buyUrl?: string;
  typeCategory?: string;
  [key: string]: any;
};
export type TDataResponse = {
  legends: Legend[];
  bubbleLegends: TBubbleLegend[];
  data: DataItem[];
};
export type TFormattedDataResponse = {
  legends: TShowCaseLegends[];
  bubbleLegends: TBubbleLegend[];
  data: DataItem[];
};
export type TreeMapDataItem = DataItem & {
  value: number | null;
  color: string;
  originalSizeValue: number | null;
  showCaseValue: number | null;
  [key: string]: any;
};
export type BubbleDataItem = DataItem & {
  name: string;
  x: number;
  y: number;
  z: number;
};
export type BubbleDataSery = {
  name: string;
  color: string;
  items: BubbleDataItem[];
};
export type Legend = {
  title: string;
  from?: number | null;
  to?: number | null;
  color: string;
  disabled?: boolean;
};
export type TShowCaseLegends = {
  key: string;
  legends: Legend[];
};
export type MarketMapBaseInfo = {
  // legends: Legend[];
  // bubbleLegends: TBubbleLegend[];
};
export type TBubbleLegend = Option & {
  color: string;
  disabled?: boolean;
};
export type SizeOption = Option & {
  pushEventName?: string;
  pushEventProp?: string;
};
export type ShowCaseOption = Option & {
  isPercent?: boolean;
  //legends?: Legend[];
  pushEventName?: string;
  pushEventProp?: string;
  decimalLength?: number;
  mode?: ModesEnum;
};
export type QuickSetting = {
  title: string;
  sizeKey: string | null;
  showCaseKey: string;
};
export type HeatMapControl = {
  size: Option | null;
  sizeOptions: Option[];
  updateSizeOptions: (updatedOptions: SizeOption[]) => void;
    showCaseLegends?: TShowCaseLegends[];
  showCase: ShowCaseOption | null;
  includeLastPrice: boolean;
};
export type BubbleControl = {
  sizeKey: string | null;
  xKey: string;
  yKey: string;
  legends: TBubbleLegend[];
};
export enum HeatMapControlActionType {
  selectSetting,
  selectShowCase,
  selectSize,
  toggleIncludeLastPrice,
  toggleLegend,
  updateSizeOptions,
  initShowCaseLegends
}
export type HeatMapControlAction =
  | {
      type: HeatMapControlActionType.selectSetting;
      payload: {
        size: Option | null;
        showCase: ShowCaseOption | null;
        setting: QuickSetting | null;
      };
    }
  | { type: HeatMapControlActionType.selectSize; payload: Option | null }
  | {
      type: HeatMapControlActionType.selectShowCase;
      payload: ShowCaseOption | null;
    }
  | { type: HeatMapControlActionType.toggleIncludeLastPrice; payload: boolean }
  | { type: HeatMapControlActionType.updateSizeOptions; payload: SizeOption[] }
  | { type: HeatMapControlActionType.initShowCaseLegends; payload: TShowCaseLegends[] }
  | { type: HeatMapControlActionType.toggleLegend; payload: Legend }; 
export enum BubbleControlActionType {
  selectSize,
  selectX,
  selectY,
  toggleLegend,
  swapAxis,
}
export type BubbleControlAction =
  | { type: BubbleControlActionType.selectSize; payload: SizeOption }
  | { type: BubbleControlActionType.selectX; payload: ShowCaseOption }
  | { type: BubbleControlActionType.selectY; payload: ShowCaseOption }
  | { type: BubbleControlActionType.toggleLegend; payload: TBubbleLegend }
  | { type: BubbleControlActionType.swapAxis };
export type TLiveData = {
  instrumentIsin: string;
  [key: string]: any;
};

type MarketMapResponse = {
  title: string;
  sizeOptions: SizeOption[];
  showCaseOptions: ShowCaseOption[];
  heatMap: {
    defaultSizeKey: string;
    defaultShowCaseKey: string;
    quickSettings: QuickSetting[];
  };
  bubble: {
    defaultSizeKey: string;
    defaultX: string;
    defaultY: string;
    legends: TBubbleLegend[];
  };
  columns?: TColumn[];
};

export type THoveredData = {
  data: HoveredDataItem | null;
  position: 'center' | 'left' | 'right';
} | null;
export default MarketMapResponse;
