import { StockChart } from 'highcharts';
import { ApexDateValue } from '.';

export type TAggregateOrDailyColumnChart = {
  date: number;
  buy: number | null;
  sell: number | null;
  value?: number | null;
};
export type TNetIssuanceCancellationChart = ApexDateValue & {
  aum: number | null;
  sum?: number | null;
};
export type TCombinationColumnLineChart = {
  date: number;
  totalCount: number | null;
  totalValue: number | null;
}[];
export type TDataColumnChartComponent = {
  y: number;
  pageUrl: string;
  label: string;
  id?: string;
  subLabel?: string;
  isCombined?: boolean;
  isComingSoon?: boolean;
  // [key:string]:any
}
export type TManipulateStockHolder = TDataColumnChartComponent & { tradeQuantity: number | undefined, tradeCapital: number | undefined }

export type TColumnChartProps = {
  id: string;
  className?: string;
  data: TDataColumnChartComponent[] | undefined;
  loading?: boolean;
  rotation?: number;
  height?: number;
  mobileHeight?: number;
  color?: string | null;
  customTooltip?: (
    e: TDataColumnChartComponent&{[key:string]:any},
    y?: number | null | undefined,
  ) => string;
  pointWidth?: number;
  onChartReady?: (chart: StockChart) => void;
  visibleDataLabels?: boolean;
  yAxisLabelVisible?: boolean;
  isPercentageValue?: boolean;
};
