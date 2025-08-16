import { BasicFundData } from 'modules/Fund/Shared/Models';
import { TPreDefinedValue } from './Screener';

export type FundItem = BasicFundData & {
  additionalFundType?: string;
  isComingSoon: boolean;
  belongToAgah: boolean;
  nationalCode: string;
};
export type TFundSearch = FundItem; //& {
//status:TStatus
//}
export type Strategies = {
  id: number;
  title: string;
  imageUrl: string;
  preDefinedValues: TPreDefinedValue[];
};
export type ChartItemFunds = {
  value: number;
  symbol: string;
  fundType: string;
  pageUrl: string;
  instrumentIsin: string;
};

export type TFundLanding = {
  agahFunds: FundItem[];
  strategies: Strategies[];
  aggregationTrade: {
    daramadSabet: string[];
    sahami: string[];
    kalayi: string[];
  };
  return: {
    daramadSabet: ChartItemFunds[];
    sahami: ChartItemFunds[];
    kalayi: ChartItemFunds[];
  };
};
export enum FundType {
  darSaham = 'در سهام',
  daramadSabet = 'با درآمد ثابت',
  kalayi = 'مبتنی بر سپرده کالایی',
  sayer = 'سایر',
  sandoghDarSandogh = 'صندوق در صندوق',
  mokhtalet = 'مختلط',
  all = 'همه صندوق ها',
}
export enum FundTypeEnum {
  stocks = '6',
  fixedIncome = '4',
  commodity = '5',
  others = 'others',
}
export enum EQueueTypeEnum {
  sell = '1',
  buy = '2',
  all = 'all',
}

export enum OptionTypeEnum {
  sell = '1',
  buy = '0',
  all = 'all',
}

export enum FundTypeCodeEnum {
  daramadSabet = '4',
  darSahaam = '6',
  mokhtalet = '7',
  kalayi = '5',
  sandooghDarSandoogh = '17',
  zaminVaSakhteman = '14',
  amlaakVaMostaghelat = '18',
  sayer = 'others',
  hame = 'all',
}
