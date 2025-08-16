import { mergeClass } from 'helpers/utils/string';
import BestLimits from 'modules/Shared/Components/BestLimits';
import Empty from 'modules/Shared/Components/Empty';
import FundSymbolInfo from 'modules/Shared/Components/SymbolInfo';
import context from 'modules/Stock/Details/Context';
import styles from 'public/styles/app/stock/details/index.module.scss';
import { useContext } from 'react';
import { Card, Col, Row } from 'react-kod';
import BoxReferences from './BoxRefrences';
import SecondListMoreData from './SecondListMoreData';
import SymbolCharts from './SymbolCharts';
import SymbolListMoreData from './SymbolListMoreData';

const SymbolTradingInfo = () => {
  const { symbolTradingInfo } = useContext(context) ?? {};
  return (
    <Card id="symbol-trading-info">
      <Row gutter={[0, 20]} className="only-mobile">
        <Col className="xs-24 sm-24">
          <FundSymbolInfo symbol={symbolTradingInfo?.symbol as string} />
        </Col>
        <Col className="xs-24 sm-24">
          <Row gutter={[20, 20]}>
            <Col
              className={mergeClass(
                'xs-24 sm-24 md-24 xl-12',
                styles.selfAlign
              )}
            >
              {symbolTradingInfo?.bestLimits ? (
                <BestLimits
                  instrumentIsin={symbolTradingInfo.instrumentIsin}
                  data={{
                    bestLimits: symbolTradingInfo?.bestLimits,
                    bestLimitTotal: symbolTradingInfo.bestLimitTotal,
                    lowPriceThreshold: symbolTradingInfo?.lowPriceThreshold,
                    highPriceThreshold: symbolTradingInfo?.highPriceThreshold,
                  }}
                />
              ) : (
                <></>
              )}
            </Col>
            <Col className="xs-24 sm-24 md-24 xl-6  ">
              <BoxReferences
                instrumentIsin={symbolTradingInfo?.instrumentIsin as string}
                codalUrl={symbolTradingInfo?.codalUrl as string}
                tsetmcURL={symbolTradingInfo?.tsetmcURL as string}
                symbol={symbolTradingInfo?.symbol ?? ''}
              />
            </Col>
            <Col
              className={mergeClass('xs-24 sm-24 md-24 xl-6', styles.selfAlign)}
            >
              <SymbolListMoreData />
            </Col>
            <Col
              className={mergeClass('xs-24 sm-24 md-24 xl-6', styles.selfAlign)}
            >
              <Row>
                <Col className="xs-24 sm-24">
                  {symbolTradingInfo == null ? <Empty /> : <SymbolCharts />}
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>
      </Row>
      <Row gutter={[0, 20]} className="only-desktop">
        <Col className="xs-24 sm-24">
          <Row gutter={[20, 20]}>
            <Col
              className={mergeClass(
                'xs-24 sm-24 md-24 xl-6 order-xl-2',
                styles.selfAlign
              )}
            >
              <FundSymbolInfo symbol={symbolTradingInfo?.symbol as string} />
              <Row gutter={[0, 20]}>
                <Col className="xs-24 sm-24  order-xl-2 ">
                  {symbolTradingInfo == null ? <Empty /> : <SymbolCharts />}
                </Col>
                <Col className="xs-24 sm-24  order-xl-1">
                  <SymbolListMoreData />
                </Col>
              </Row>
            </Col>
            <Col
              className={mergeClass(
                styles['symbol-list-bottom'],
                'xs-24 sm-24 md-24 xl-6 order-xl-3',
                styles.selfAlign
              )}
            >
              <SecondListMoreData />
              <BoxReferences
                instrumentIsin={symbolTradingInfo?.instrumentIsin as string}
                codalUrl={symbolTradingInfo?.codalUrl as string}
                tsetmcURL={symbolTradingInfo?.tsetmcURL as string}
                symbol={symbolTradingInfo?.symbol ?? ''}
              />
            </Col>
            <Col className={'xs-24 sm-24 md-24 xl-12 order-xl-1'}>
              {symbolTradingInfo?.bestLimits ? (
                <BestLimits
                  instrumentIsin={symbolTradingInfo.instrumentIsin}
                  data={{
                    bestLimits: symbolTradingInfo?.bestLimits,
                    bestLimitTotal: symbolTradingInfo.bestLimitTotal,
                    lowPriceThreshold: symbolTradingInfo?.lowPriceThreshold,
                    highPriceThreshold: symbolTradingInfo?.highPriceThreshold,
                  }}
                />
              ) : (
                <></>
              )}
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  );
};
export default SymbolTradingInfo;
