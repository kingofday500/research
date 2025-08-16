import StockBaseInfoResponse, { TabOptionEnum } from '../Models';
import OptionPage from './Option';
import StockPage from './Stock';

type Props = {
  activeTab: string;
 data:StockBaseInfoResponse;
};

const SwitchStockTabs = ({
  activeTab,
  data
}: Props) => {
  switch (activeTab) {
    case TabOptionEnum.stock:
      return <StockPage 
       data={data} />;
    case TabOptionEnum.option:
      return <OptionPage 
       data={data} />;
    default:
      return <StockPage 
       data={data} />;
  }
};

export default SwitchStockTabs;
