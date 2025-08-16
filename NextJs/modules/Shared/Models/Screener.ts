import { Dispatch, ReactNode, SetStateAction } from 'react';
import { SortType } from '.';

export type TScreenerDataItem = {
  [key: string]: any;
};
export type TFilterValue = {
  columnId: number;
  value: string | null;
};
export type TCategory = {
  id: number;
  title: string;
};
export enum StrategyTypeEnum {
  none = 0,
  main = 1,
  quick = 2,
  user = 3,
}
export class TStrategy {
  id: number | string;
  count?: number;
  description: string | null;
  imageUrl: string | null;
  preDefinedValues: TPreDefinedValue[] | null;
  sortColumnId?: number | null;
  sortType?: SortType | null;
  title: string;
  type: StrategyTypeEnum;
  withETFCount?: number;
  withETFPreDefinedValues?: TPreDefinedValue[] | null;
  constructor() {
    this.id = 0;
    this.count = 0;
    this.withETFCount = 0;
    this.description = '';
    this.preDefinedValues = null;
    this.withETFPreDefinedValues = null;
    this.imageUrl = null;
    this.sortColumnId = null;
    this.sortType = SortType.none;
    this.title = '';
    this.type = StrategyTypeEnum.none;
  }
}
export type TGroup = {
  id: number | string;
  defaultColumnGroupId?: number | string;
  title: string;
  columns: number[];
  entityIds?: any[];
  filters?: TFilterValue[];
  type?: 'default' | 'user';
};
export enum FilterTypeEnum {
  None = 0,
  NumberSlider = 1,
  NumberRange = 2,
  MultiSelect = 3,
  CheckBox = 4,
  DateRange = 5,
  SingleSelect = 6,
  Boolean = 7,
  Min = 8,
  Max = 9,
  ExactValue = 10,
  RadioButton = 11,
  MultiSelectSlider = 13,
  SingleSelectWithToggle = 14,
  ColoredCheckBox = 15,
  SingleSelectNumberRange = 16,
  MultiSelectWithSort = 17,
}
export enum DataTypeEnum {
  None = 0,
  Text = 1,
  Url = 2,
  Money = 3,
  Number = 4,
  Email = 5,
  Percent = 7,
  DateOnly = 8,
  Bool = 9,
  Identifier = 10,
  LastDataUpdate = 11,
  DateTime = 12,
  Multiline = 13,
  UpDownArrow = 14,
  //"نمایش بر اساس کلید، کمتر از صفر قرمز و بیشتر از صفر سبز"
  IdentifierRedGreen = 15,
  //"نمایش بر اساس مقدار، کمتر از صفر قرمز و بیشتر از صفر سبز"
  RedGreen = 16,
  //"ستون شامل عکس و تسکت ثانویه که در ویو تایپ دیتا آی ستونهای دیگر مشخص میشوند"
  Main = 17,
  ProgressBar = 18,
  //"ستون اصلی به صورت قیمتی و ستون درصدی در ویو تایپ دیتا مشخص میشود"
  PriceAndPercent = 19,
  //"ستون اصلی به صورت درصدی و ستون پرایس در ویو تایپ دیتا مشخص میشود"
  PercentAndPrice = 20,
  //نوع نمایشی تاریخ و فاصبه زمانی تا امروز
  DateWithOffset = 21,
  //نوع نمایشی همراه با متن ثانویه و تگ
  Secondry = 22,
  //جهت  نمایش اعداد بزرگ با ضریب
  BigNumber = 23,
  //نمایش ولیو عددی با رنگ خاص و تکستی در کنار ان
  RedGreenWithSuffix = 24,
  //نمایش ی عدد با فرمتر اعداد بزرگ و تکستی درون پرانتز در کنار آن
  NumericWithTextInParentheses = 25,
  //نمایش مقدار عددی با متن قرمز در صورت وجود
  NumericWithRedSuffix = 26,
  //Percent value without color
  PercentWithoutColor = 27,
  //
  DonutChart = 28,
  //اعداد بزرگی که بوسیله ضریب مشخض شده و بنسبت مقدار بزرگتر یا کوچکتر از 0 رنگ میپذیرند
  BigNumberRedGreen = 29,
  //لینک خرید برای صندوق های اگاه
  BuyUrl = 30,
  //only in client side for Some Actions
  //Action = 100,
}
export type TPreDefinedValue = TFilterValue & {
  data: any;
  title: string;
  filterType: FilterTypeEnum;
  disabledFilters?: number[];
};
export interface ITopFilterItem {
  label: string;
  count: number;
  mutualCount?: number;
  isOkToTradeCount?: number;
  preDefinedValues: TFilterValue[];
}
export type TTopFilter = {
  title: string;
  data: ITopFilterItem[];
};
export type TFilterInfo = {
  id: number | string;
  filterTitle: string | null;
  subTitle: string | null;
  filterOrder: number;
  suffix: string | null;
  filterType: FilterTypeEnum;
  //disabled: boolean;
  tooltip?: string;
  data: any;
  dataType: DataTypeEnum;
  disabledFilters?: [number, any][];
};
export interface TFilterProps {
  id?: string;
  column: TFilterInfo;
  addFilter: (column: TFilterInfo, value: any) => void;
  removeFilter: (column: TFilterInfo) => void;
  prevValue: any;
  disabled?: boolean;
  suffix?: ReactNode;
  modalId?: string;
  className?: string;
  [key: string]: any;
}
export type TColumn = {
  unit?: string | null;
  name: string;
  title: string | null;
  categoryId: number | null;
  isFixed: boolean | null;
  pinned?: 'left' | 'right' | null;
  minWidth?: number | null;
  maxWidth?: number | null;
  isSortAbsolute?: boolean | null;
  pushEventColumnId?: string | null;
  pushEventName?: string | null;
  pushEventProp?: string | null;
  cellRenderer?: any;
  filter?: boolean;
  order?: number;
  dataTypeParams?: number[];
} & TFilterInfo;
export type TSearchTextSetter = Dispatch<SetStateAction<string>>;
export enum ScreenerTypeEnum {
  mutualScreener = 'mutual-screener',
  etfScreener = 'etf-screener',
  stockScreener = 'stock-screener',
}
export type TCompareInfo = {
  rowSelectLimit: number;
  compareTypes: { type: string; title: string; img: string }[];
  onSelectType: (type: string, items: any[]) => void;
  avatarInfo: (item: any) => {
    src: string;
    href: string;
    label: string;
    alt: string;
  };
};
export type TUserData = {
  columnGroups: TGroup[];
  strategies: TStrategy[];
};
