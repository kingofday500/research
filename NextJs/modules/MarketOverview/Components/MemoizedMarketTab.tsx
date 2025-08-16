import { memo } from 'react';
import {
    MarketEnum,
    TOverViewFunds,
    TOverViewIndustry,
    TOverViewOption,
    TOverViewStockResult
} from '../models';
import FundsTab from './Funds';
import OptionTab from './Option/Components';
import StockTab from './Stock';
import IndustryTab from './industry';

type Props = {
  activeTab: string;
  stockTabData: TOverViewStockResult;
  fundsTabData: TOverViewFunds;
  industryTabData: TOverViewIndustry;
  optionTabData: TOverViewOption;
  loadingStockData: boolean;
  loadingFundData: boolean;
  loadingIndustryData: boolean;
  loadingOptionData:boolean;
};

const MemoizedMarketTab = ({
  activeTab,
  stockTabData,
  fundsTabData,
  industryTabData,
  optionTabData,
  loadingFundData,
  loadingStockData,
  loadingIndustryData,
  loadingOptionData
}: Props) => {
  switch (activeTab) {
    case MarketEnum.stocks:
      return <StockTab loading={loadingStockData} data={stockTabData} />;
    case MarketEnum.funds:
      return <FundsTab loading={loadingFundData} data={fundsTabData} />;
    case MarketEnum.industry:
      return (
        <IndustryTab loading={loadingIndustryData} data={industryTabData} />
      );
      case MarketEnum.option:
        return (
          <OptionTab loading={loadingOptionData} data={optionTabData} />
        );
    default:
      return <StockTab loading={loadingStockData} data={stockTabData} />;
  }
};

export default memo(MemoizedMarketTab);
