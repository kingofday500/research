import { Option } from 'modules/Shared/Models';
import { TFilterInfo } from 'modules/Shared/Models/Screener2';

export enum ModesEnum {
  heatmap = 'heatmap',
  bubble = 'bubble',
  both = 'both',
}
export type TDataItem = {
  optionIsin: string;
  transactionValue?: number | null; //ارزش معاملات
  corporationMovement?: number | null; //تحرکات
  leverageValue?: number | null; //نسبت اهرم
  differencePercentage?: number | null; //درصد تغییر موقعیت های باز
  openPosition?: number | null; //تعداد موقعیت های باز
  optionStatusText?: number | null; //وضعیت
  instrumentIsin: string; //level 1
  symbol: string; //level 1
  name: string;
  industryCode: string; //level 0
  industryName: 'صندوق های قابل معامله'; //level 0
  lastPriceChangePercent?: number | null; //درصد آخرین قیمت
  lastPrice?: number | null;
  strikePrice?: number | null; //قیمت اعمال
  closingPriceChangePercent?: number | null; //درصد پایانی قیمت
  closingPrice?: number | null;
  tradedQuantity?: number | null; //حجم معاملات
  endDate?: string | null;
  pageUrl?: string | null;
  marketName?: string | null;
  type?: string | null;
  optionTypeText?: string | null;
  scaleTitle?: string | null;
  icon?: string | null;
  optionTypeColor?: string | null;
  closingPriceYesterday?: number | null;
};
export type THoveredData = {
  data: TDataItem | null;
  position: 'center' | 'left' | 'right';
} | null;
export type TreeMapDataItem = TDataItem & {
  value: number | null;
  color: string;
  originalSizeValue: number | null;
  showCaseValue: number | string | null;
  [key: string]: any;
};
export type TLegend = {
  title: string;
  from?: number | null;
  to?: number | null;
  exactValue?: string;
  color: string;
  disabled?: boolean;
};
export type TBubbleLegend = Option & {
  color: string;
  disabled?: boolean;
};
export type TSizeOption = Option & {
  pushEventName?: string;
  pushEventProp?: string;
};
export type TShowCaseOption = Option & {
  isPercent?: boolean;
  legends?: TLegend[];
  pushEventName?: string;
  pushEventProp?: string;
  decimalLength?: number;
  mode?: ModesEnum;
};
export type TQuickSetting = {
  title: string;
  sizeKey: string | null;
  showCaseKey: string;
};
export type THeatMapControl = {
  size: Option | null;
  sizeOptions: Option[];
  updateSizeOptions: (updatedOptions: TSizeOption[]) => void;
  showCase: TShowCaseOption | null;
  includeLastPrice: boolean;
};
export enum HeatMapControlActionTypeEnum {
  selectSetting,
  selectShowCase,
  selectSize,
  toggleIncludeLastPrice,
  toggleLegend,
  updateSizeOptions,
}
export type THeatMapControlAction =
  | {
      type: HeatMapControlActionTypeEnum.selectSetting;
      payload: {
        size: Option | null;
        showCase: TShowCaseOption | null;
        setting: TQuickSetting | null;
      };
    }
  | { type: HeatMapControlActionTypeEnum.selectSize; payload: Option | null }
  | {
      type: HeatMapControlActionTypeEnum.selectShowCase;
      payload: TShowCaseOption | null;
    }
  | {
      type: HeatMapControlActionTypeEnum.toggleIncludeLastPrice;
      payload: boolean;
    }
  | {
      type: HeatMapControlActionTypeEnum.updateSizeOptions;
      payload: TSizeOption[];
    }
  | { type: HeatMapControlActionTypeEnum.toggleLegend; payload: TLegend };

export type TBaseInfoResponse = {};
export type TBaseInfo = {
  title: string;
  sizeOptions: TSizeOption[];
  showCaseOptions: TShowCaseOption[];
  heatMap: {
    defaultSizeKey: string;
    defaultShowCaseKey: string;
    quickSettings: TQuickSetting[];
  };
  // bubble: {
  //   defaultSizeKey: string;
  //   defaultX: string;
  //   defaultY: string;
  //   legends: TBubbleLegend[];
  // };
  filtersInfo?: TFilterInfo[];
};
