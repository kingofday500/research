export type TooltipItem =
  | string
  | {
      value?: string | number | null;
      name?: string;
      color?: string;
      colorForValue?: boolean;
      divider?: boolean;
      redGreenMode?: boolean;
      formatValue?: boolean;
      dir?: 'rtl' | 'ltr';
      prefix?: string;
      suffix?: string;
    };
export type CandleData = {
  open: number;
  high: number;
  low: number;
  close: number;
  x: number; //dateTime
};
