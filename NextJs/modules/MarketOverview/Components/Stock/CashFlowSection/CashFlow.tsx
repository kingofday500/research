import LargestInflowAndOutflowCash from 'modules/MarketOverview/Components/Stock/CashFlowSection/LargestInflowAndOutflowCash';
import MainCashFlow from 'modules/MarketOverview/Components/Stock/CashFlowSection/MainCashFlow';
import { Col, Row } from 'react-kod';

const CashFlow = () => {
  return (
    <>
      <Row gutter={[20, 20]}>
        <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
          <MainCashFlow chartId="combination-line-and-candle-chart" />
        </Col>
        <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
          <LargestInflowAndOutflowCash chartId="cashflow-column-stock" />
        </Col>
      </Row>
    </>
  );
};

export default CashFlow;
