import Returns from 'modules/MarketOverview/Components/Funds/BestInMarketSection/Returns';
import TradesValue from 'modules/MarketOverview/Components/Funds/BestInMarketSection/TradesValue';
import { Col, Row } from 'react-kod';

const BestInMarket = () => {
  return (
    <Row gutter={[20, 40]}>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <Returns
          chartId={['fixedIncome', 'stockType', 'commodity', 'others']}
        />
      </Col>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <TradesValue
          chartId={['all', 'fixedIncome', 'stockType', 'commodity', 'others']}
        />
      </Col>
    </Row>
  );
};

export default BestInMarket;
