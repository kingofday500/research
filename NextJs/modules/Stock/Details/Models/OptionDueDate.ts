export enum OptionStatusType {
  None = -1,
  ATM = 0,
  ITM = 1,
  OTM = 2,
}

export interface IOptionDueDateDetails {
  buyEndDate: string;
  sellEndDate: string;
  buyTitle: string;
  sellTitle: string;
  buyLastPriceChangePercent: number;
  sellLastPriceChangePercent: number;
  buyLastPrice: number;
  sellLastPrice: number;
  buyOptionType: number;
  sellOptionType: number;
  buyStatus: OptionStatusType;
  sellStatus: OptionStatusType;
  buyTransactionValue: number;
  sellTransactionValue: number;
  buyOpenPosition: number;
  sellOpenPosition: number;
  strikePrice: number;
  pageUrl: string;
}

export interface IOptionsDueDateResponse {
  errorMessage: string | null;
  isSuccess: boolean;
  statusCode: number;
  data: IOptionDueDateDetails[];
}
