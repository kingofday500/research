import TechnicalToolButton from 'modules/Industry/Details/Components/SymbolTradingInfo/TechnicalToolButton';
import { IndustryDetailsContext } from 'modules/Industry/Details/Context';
import FundSymbolInfo from 'modules/Shared/Components/SymbolInfo';
import { useContext } from 'react';
import { Col, Row } from 'react-kod';
import SymbolCharts from './SymbolCharts';
import SymbolListMoreData from './SymbolListMoreData';

const SymbolTradingInfoDesktop = () => {
  const { name } = useContext(IndustryDetailsContext) ?? {};
  return (
    <Row gutter={[20, 20]} className="only-desktop">
      <Col className="xs-24 sm-6">
        <FundSymbolInfo symbol={name as string} />

        <TechnicalToolButton />
      </Col>
      <Col className="xs-24 sm-6 xl-12">
        <SymbolListMoreData />
      </Col>{' '}
      <Col className="xs-24 sm-6">
        {' '}
        <SymbolCharts />
      </Col>
    </Row>
  );
};

export default SymbolTradingInfoDesktop;
