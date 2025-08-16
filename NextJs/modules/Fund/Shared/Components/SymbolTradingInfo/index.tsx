import Empty from 'modules/Shared/Components/Empty';
import FundSymbolInfo from 'modules/Shared/Components/SymbolInfo';
import { Card, Col, Row } from 'react-kod';
import BestLimits from '../../../../Shared/Components/BestLimits';
import { SymbolTradingInfo as TSymbolTradingInfo } from '../../Models';
import BoxReference from './BoxRefrences';
import FundSymbolCharts from './FundSymbolCharts';
import FundSymbolDetailsTrades from './FundSymbolDetailsTrades';
import SecondDetailsTrendList from './SecondDetailsTrendList';

const SymbolTradingInfo = ({ data }: { data: TSymbolTradingInfo }) => {

  const symbolDetailsTradesData = {
    bubbleLive: data?.bubbleLive,
    tradeCount: data?.tradeCount,
    tradeCapital: data?.tradeCapital,
    tradeQuantity: data?.tradeQuantity,
    instrumentIsin: data?.instrumentIsin,
      maximumCashFlow: data?.maximumCashFlow,
    individualBuyPerCapita: data?.individualBuyPerCapita,
    customerPowerByFormula: data?.customerPowerByFormula,
    individualBuyMinusSellPerCapital: data?.individualBuyMinusSellPerCapital,
    individualBuyQuantity: data?.individualBuyQuantity,
    individualSellQuantity: data?.individualSellQuantity,
    corporationBuyQuantity: data?.corporationBuyQuantity,
    corporationSellQuantity: data?.corporationSellQuantity,
  };
  return (
    <Card id="symbolTradingInfo">
     
        <Row gutter={[20, 20]} className='only-mobile'>
          <Col className="xs-24 sm-24 ">
            <FundSymbolInfo symbol={data?.symbol} />
          </Col>
          <Col className={'xs-24 sm-24 md-24 xl-12 '}>
            <BestLimits
              instrumentIsin={data.instrumentIsin}
              data={{
                bestLimits: data?.bestLimits,
                bestLimitTotal: data.bestLimitTotal,
                highPriceThreshold: data?.highPriceThreshold,
                lowPriceThreshold: data?.lowPriceThreshold,
              }}
            />
          </Col>{' '}
          <Col className="xs-24 sm-24 ">
            <BoxReference
              symbol={data.symbol}
              instrumentIsin={data?.instrumentIsin}
              codalUrl={data?.codalUrl}
              tsetmcURL={data?.tsetmcURL}
            />
          </Col>
          <Col className="xs-24 sm-24 md-24 lg-6">
            <FundSymbolDetailsTrades
              symbolDetailsTradesData={symbolDetailsTradesData}
            />
            <SecondDetailsTrendList
              symbolDetailsTradesData={symbolDetailsTradesData}
            />
          </Col>
          <Col className="xs-24 sm-6">
            {' '}
            {data == null ? <Empty /> : <FundSymbolCharts data={data} />}
          </Col>
        </Row>
   
        <Row gutter={[0, 20]} className='only-desktop'>
          <Col className="xs-24 sm-24">
            <Row gutter={[20, 20]}>
              <Col className={'xs-24 sm-24 md-24 xl-12 order-xl-2'}>
                <Row>
                  <Col className={'xs-0 sm-0 md-24'}>
                    <FundSymbolInfo symbol={data?.symbol} />
                  </Col>
                  <Col className={'xs-24 sm-24'}>
                    <Row gutter={[20, 20]}>
                      <Col className={'xs-24 sm-24 md-24 xl-12'}>
                        <Row gutter={[0,20]}> 
                          <Col className="xs-24 sm-24  order-xl-2">
                            {data == null ? (
                              <Empty />
                            ) : (
                              <FundSymbolCharts data={data} />
                            )}
                          </Col>
                          <Col className="xs-24 sm-24  order-xl-1">
                           
                            <FundSymbolDetailsTrades
                              symbolDetailsTradesData={symbolDetailsTradesData}
                            />
                          </Col>
                        </Row>
                      </Col>
                      <Col
                        className={
                          'xs-24 sm-24 md-24 xl-12 justify-between column   '
                        }
                      >
                        <SecondDetailsTrendList
                          symbolDetailsTradesData={symbolDetailsTradesData}
                        />
                        <BoxReference
                          symbol={data.symbol}
                          instrumentIsin={data?.instrumentIsin}
                          codalUrl={data?.codalUrl}
                          tsetmcURL={data?.tsetmcURL}
                        />
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </Col>
              <Col className={'xs-24 sm-24 md-24 xl-12 order-xl-1'}>
                <BestLimits
             
                  instrumentIsin={data.instrumentIsin}
                  data={{
                    bestLimits: data?.bestLimits,
                    bestLimitTotal: data.bestLimitTotal,
                    highPriceThreshold: data?.highPriceThreshold,
                    lowPriceThreshold: data?.lowPriceThreshold,
                  }}
                />
              </Col>
            </Row>
          </Col>
        </Row>
    
    </Card>
  );
};
export default SymbolTradingInfo;
