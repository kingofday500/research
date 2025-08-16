import { ApexDateValue, StatusMarketEnum } from 'modules/Shared/Models';

export type IndexData = {
  lastIndex?: number; //removed after remove old home page
  changePercent?: number;
  changePrice?: number;
  tradeValue?: number;
  dayLastPrice?: number | null;
  marketTrend?: StatusMarketEnum;
};
export type TIndexDataValueDate = IndexData & {
  today?: { value: number; date: number }[];
};
export type TIndexDataDaily = IndexData & { today?: string[] };
export type TIndexDataArray = IndexData & { today?: [string, number | null][] };

// export type Index = {
//     lastIndex?: number;
//     changePercent?: number;
//     changePrice?: number;
//     tradeValue?: number;
//     today?: [string, number | null][];
//   };
export enum Range {
  oneMonth = '0',
  oneYear = '1',
}
export enum Market {
  bource = '0',
  otc = '1',
  equalWeightIndex = '2',
}
export type IndexItem = ApexDateValue & {
  valueChange: number;
  percentageChange: number;
};
