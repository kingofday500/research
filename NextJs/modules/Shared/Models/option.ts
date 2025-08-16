export enum OptionEnum {
  buy = 1,
  sell = 2,
  hame = 'all',
}

export type OptionItem = {
  pageUrl: string;
  isin: string;
  icon: string;
  name: string;
  company: string;
};