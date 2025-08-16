import SymbolTradingInfoMobile from 'modules/Industry/Details/Components/SymbolTradingInfo/SymbolTradingInfo.mobile';
import { Card } from 'react-kod';
import SymbolTradingInfoDesktop from './SymbolTradingInfoDesktop';

const SymbolTradingInfo = () => {
  return (
    <Card id="symbol-trading-info">
    <SymbolTradingInfoMobile />
     <SymbolTradingInfoDesktop />
    </Card>
  );
};
export default SymbolTradingInfo;
