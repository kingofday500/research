import { Col, Row } from 'react-kod';
import Returns from './Returns';
import SuspiciousVolume from './SuspiciousVolume';
import Trades from './Trades';
import TransferOfOwnership from './TransferOfOwnership';
import StockSymbolePositiveNegative from 'modules/MarketOverview/Components/Stock/BestInMarketSection/Trades/StockSymbolPositiveNagative';

const BestInMarket = () => {
  return (
    <div>
      <Row gutter={[20, 40]}>
        <Col
          className="xs-24 sm-24 md-24 lg-24 xl-12"
          id="best-return-overview"
        >
          <Returns chartId="return-best-in-market" />
        </Col>
        <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
          <Trades
            tradesCapitalChartId="trades-most-value"
            tradesQuantityChartId="trades-most-volume"
          />
        </Col>
        <Col className="xs-24 sm-24 md-24 lg-24 xl-24">
          <StockSymbolePositiveNegative chartId="negative-positive-symbol-chart" />
        </Col>
        <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
          <SuspiciousVolume chartId="suspicious-volume" />
        </Col>
        <Col className="xs-24 sm-24 md-24 lg-24 xl-12">
          <TransferOfOwnership chartId="transfer-of-ownership" />
        </Col>
      </Row>
    </div>
  );
};

export default BestInMarket;
