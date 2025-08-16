import { TOverView } from 'modules/Shared/Models';
import {
  BasicFundData,
  CombinationEtf,
  CombinationMutual,
  FurtherInfo,
  ITrends,
  Summary,
  SymbolTradingInfo,
  TOperation,
  TopInfoEtf,
} from '.';

export interface TopInfoEtfLeverage extends TopInfoEtf {
  leverageRatioMultipliedByAssetStructureStockPercent: number;
  maximumProfitPercent: number;
  minimumProfitPercent: number;
}

export interface LeverageInfo {
  nav: number;
  leverageRatioMultipliedByAssetStructureStockPercent: number;
  assetDate: string;
  siblingPageUrl: string;
}
export interface ParentTrends extends ITrends {
  nationalCode: string;
}

export interface FurtherInfoLeverageEtf extends FurtherInfo {
  maximumProfitPercent: number;
  minimumProfitPercent: number;
  leverageRatio: number;
  leverageRatioMultipliedByAssetStructureStockPercent: number;
}
export type TEtfLeverageBaseInfoAdditional = {
  furtherInfo: FurtherInfoLeverageEtf;
  combination: CombinationEtf;
  leverageInfo: LeverageInfo;
};
export type TMutualLeverageBaseInfoAdditional = {
  furtherInfo: FurtherInfoMutual;
  combination: CombinationMutual;
  leverageInfo: LeverageInfo;
};
export type EtfLeverageBaseInfoResponse = {
  nationalCode: string;
  isComingSoon: boolean;
  icon: string;
  instrumentIsin: string;
  name: string;
  topInfo: TopInfoEtfLeverage;
  symbolTradingInfo: SymbolTradingInfo;
  summary: Summary;
  parentTrends: ParentTrends;
  trends: ITrends;
  overView: TOverView;
  operation: TOperation;
};

export interface TopInfoMutual
  extends Omit<BasicFundData, 'pageUrl' | 'symbol'> {
  purchaseNavPerShare: number;
  earlyExitPenalty: boolean | null;
  assetDate: string;
  nav: number;
  buyUrl: string;

  minimumProfitPeriod: number;
  maximumProfitPercent: number;
  minimumProfitPercent: number;
}
export interface FurtherInfoMutual extends FurtherInfo {
  minimumProfitPeriod: number;
  maximumProfitPercent: number;
  minimumProfitPercent: number;
}

export type MutualLeverageBaseInfoResponse = {
  nationalCode: string;
  isComingSoon: boolean;
  icon: string;
  name: string;
  topInfo: TopInfoMutual;
  operation: TOperation;
  trends: ITrends;
  parentTrends: ParentTrends;
  summary: Summary;
  furtherInfo: FurtherInfoMutual;
  combination: CombinationMutual;
  leverageInfo: LeverageInfo;
};
