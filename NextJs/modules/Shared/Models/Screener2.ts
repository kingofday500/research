import { Dispatch, SetStateAction } from 'react';
import { SortType } from '.';
export enum ScreenerTypeEnum {
  mutualScreener = 'mutual-screener',
  etfScreener = 'etf-screener',
  stockScreener = 'stock-screener',
  optionScreener = 'option-screener',
}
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
  RedGreenTextChevron = 31,
  //only in client side for Some Actions
  //Action = 100,
}
export type TColumnInfo = {
  id: number;
  type: DataTypeEnum;
  title: string;
  relatedData: [string, ...(string | null)[]];
  minWidth?: number | null;
  unit?: null | string;
  suffix?: null | string;
  prefix?: null | string;
  tooltip?: null | string;
  isDefault?: boolean;
  isSortAbsolute?: boolean;
  push: { prop: string; event: string }[];
  pushEventColumnName?: string;
  addiotionalData?: unknown;
};
export type TFilterInfo<T = unknown> = {
  id: number;
  type: FilterTypeEnum;
  title: string;
  subTitle?: string;
  column: string;
  categoryId: number;
  suffix?: string;
  tooltip?: string;
  data: T;
  disabled?: boolean;
  disabledFilters?: [number, any][];
};
export type TScreenerDataItem = {
  [key: string]: any;
};
export type TFilterValue = {
  filterInfoId: number;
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
export type TFilter = Omit<TFilterInfo, 'id'> & {
  filterInfoId: number;
  value: string | null;
};
export class TStrategy {
  id: number | string;
  count?: number;
  description: string | null;
  imageUrl: string | null;
  preDefinedValues: TFilterValue[] | null;
  sortColumnId?: number | null;
  sortType?: SortType | null;
  title: string;
  type: StrategyTypeEnum;
  withETFCount?: number;
  withETFPreDefinedValues?: TFilterValue[] | null;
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
  columnInfoIds: number[];
  entityIds?: any[];
  filters?: TFilterValue[];
  type?: 'default' | 'user';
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
export type TScreenerBaseInfoResponse = {
  columns: string[];
  columnsInfo: TColumnInfo[];
  filtersInfo: TFilterInfo[];
  categories: TCategory[];
  groups: TGroup[];
  strategies: TStrategy[];
  typeFilter?: TTopFilter;
  isBot?: boolean;
};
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
export interface TFilterProps<T = unknown> {
  filterInfo: TFilterInfo<T>;
  addFilter: (column: TFilterInfo, value: any) => void;
  removeFilter: (column: TFilterInfo) => void;
  prevValue: any;
  modalId?: string;
  className?: string;
  [key: string]: any;
}
export enum InstrumentColorEnum {
  yellow = 'yellow',
  orange = 'orange',
  red = 'red',
  green = 'green',
}
export type TSearchTextSetter = Dispatch<SetStateAction<string>>;
