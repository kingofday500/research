import { Col, Row } from 'react-kod';
import MostOpenInterestChange from './MostOpenInterestChange';
import SuspiciousVolume from './SuspiciousVolume';
import TradeQuantity from './TradeQuantity';
import TradesValue from './TradesValue';
import { IMarketOptionsOverviewAdditional } from 'modules/MarketOverview/models';

const BestInMarket = ({data,loading}: {data:IMarketOptionsOverviewAdditional|null;loading:boolean}) => {
  return (
    <Row gutter={[20, 40]}>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <TradesValue loading={loading} data={data} />
      </Col>{' '}
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <MostOpenInterestChange loading={loading} data={data} />
      </Col>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <TradeQuantity loading={loading} data={data} />
      </Col>{' '}
      <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
        <SuspiciousVolume loading={loading} data={data} />
      </Col>
    </Row>
  );
};

export default BestInMarket;
