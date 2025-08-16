import { Col, Row } from 'react-kod';
import Returns from './Returns';
import Trades from './TopTradesCapital';

const BestInMarket = () => {
  return (
    <Row gutter={[20, 40]}>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <Returns chartId='return-best-in-market' />
      </Col>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <Trades chartId='trades-most-value' />
      </Col>
    </Row>
  );
};

export default BestInMarket;
