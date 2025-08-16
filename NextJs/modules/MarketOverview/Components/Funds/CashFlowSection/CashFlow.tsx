import LargestInflowAndOutflowCash from 'modules/MarketOverview/Components/Funds/CashFlowSection/largestInflowAndOutflowCash';
import NetInOutCashFlow from 'modules/MarketOverview/Components/Funds/CashFlowSection/NetInOutCashFlow';
import { Col, Row } from 'react-kod';

const CashFlow = () => {
  return (
    <Row gutter={[20, 20]}>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12" id="net-inOut-cashflow">
        <NetInOutCashFlow chartId={['fixedIncome', 'stockType', 'commodity']} />
      </Col>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <LargestInflowAndOutflowCash chartId="cashflow-column-fund" />
      </Col>
    </Row>
  );
};

export default CashFlow;
