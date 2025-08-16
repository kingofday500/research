import { Col, Row } from 'react-kod';
import FundSymbolInfo from 'modules/Shared/Components/SymbolInfo';
import TechnicalToolButton from 'modules/Industry/Details/Components/SymbolTradingInfo/TechnicalToolButton';
import SymbolListMoreData from './SymbolListMoreData';
import SymbolCharts from './SymbolCharts';
import { useContext } from 'react';
import { IndustryDetailsContext } from 'modules/Industry/Details/Context';

const SymbolTradingInfoMobile = () => {
  const { name } = useContext(IndustryDetailsContext) ?? {};

  return (
    <Row gutter={[20, 20]} className='only-mobile'>
      <Col className="xs-24 sm-24 order-sm-0">
        <FundSymbolInfo symbol={name as string} />
      </Col>

      <Col className="xs-24 sm-24 md-24 order-sm-3 order-xl-3">
        <SymbolListMoreData />
      </Col>
      <Col className="xs-24 sm-24 order-sm-2 order-xl-2">
        <TechnicalToolButton />
      </Col>

      <Col className="xs-24 sm-24 order-sm-1 order-xl-1">
        {' '}
        <SymbolCharts />
      </Col>
    </Row>
  );
};

export default SymbolTradingInfoMobile;
