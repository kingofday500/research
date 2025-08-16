
export type StockItem = {
  instrumentIsin: string;
  symbol: string;
  icon: string | null;
  companyName: string;
  isComingSoon: boolean;
  marketPositionColor: string;
};
export type TStockItemSearch = StockItem & {
  isOkToTrade: boolean;
};
