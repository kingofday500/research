export enum TradingViewIndicatorType {
  MovingAverage = 1,
  Oscillators = 2,
}
export type TradingViewIndicator = {
  id: number;
  title: string;
  key: string;
  type: TradingViewIndicatorType;
  params: string;
};
export type TechnicalState = {
  value?: number;
  buyValue?: number;
  sellValue?: number;
  neutralValue?: number;
  action: IndicatorAction;
  tooltip: string;
};
export enum IndicatorAction {
  StrongSell = -2,
  Sell = -1,
  Buy = 1,
  StrongBuy = 2,
  neutral = 0,
}
export type IndicatorItem = {
  id: number;
  title: string;
  value: number;
  tooltip: string | null;
  action: IndicatorAction;
  studyType?: string;
  studyParams?: any;
};
export type IndicatorRange = {
  summary: TechnicalState;
  movingAverageState: TechnicalState;
  oscillatorState: TechnicalState;
  oscillators: IndicatorItem[] | null;
  movingAverages: IndicatorItem[] | null;
};
export type PivotItem = {
  model: string;
  classic: number | null;
  fibonacci: number | null;
  woodie: number | null;
  camarilla: number | null;
  dm: number | null;
};
export type TechnicalIndicatorResponse = {
  indicators: {
    oneDay: IndicatorRange | null;
    oneWeek: IndicatorRange | null;
    oneMonth: IndicatorRange | null;
  };
  pivots: {
    lastMonth: PivotItem[] | null;
    lastSeason: PivotItem[] | null;
    lastYear: PivotItem[] | null;
  };
};
