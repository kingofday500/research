import { StockChart } from 'highcharts';
import { ReactNode } from 'react';
import { ChartRangeType } from '.';

export type TrendFilterProps = {
  dates: [null | Date, null | Date];
  range: ChartRangeType | null;
  updating: boolean;
  updateCharts: boolean;
};
export interface ITab {
  key: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}
export interface ITabInfo {
  chart: StockChart;
  minDate: number;
  maxDate: number;
}
export interface TrendChartProps {
  lastTrendDate: string;
  activityStartDate: string;
  isSahami?: boolean;
  isDaramadSabet?: boolean;
}
