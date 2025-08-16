import { mergeClass } from 'helpers/utils/string';
import BestLimits from 'modules/Shared/Components/BestLimits';
import Empty from 'modules/Shared/Components/Empty';
import FundSymbolInfo from 'modules/Shared/Components/SymbolInfo';
import styles from 'public/styles/app/option/details/index.module.scss';
import { Card, Col, Row } from 'react-kod';
import OptionSecondListMoreData from './OptionSecondListMoreData';
import OptionCharts from './OptionChart';
import OptionListMoreData from './OptionListMoreData';
import { TradingInfo } from 'modules/Option/Details/Models';

const OptinTradingInfo = ({
  tradingData,
  instrumentIsin,
}: {
  tradingData: TradingInfo | undefined;
  instrumentIsin: string;
}) => {
  return (
    <Card id="symbol-trading-info">
      <Row gutter={[0, 20]} className="only-mobile">
        <Col className="xs-24 sm-24">
          <FundSymbolInfo
            symbol={tradingData?.optionName as string}
            title="optionSymbolInfo"
          />
        </Col>
        <Col className="xs-24 sm-24">
          <Row gutter={[20, 20]}>
            <Col
              className={mergeClass(
                'xs-24 sm-24 md-24 xl-12',
                styles.selfAlign
              )}
            >
              
                <BestLimits
                  instrumentIsin={instrumentIsin}
                  data={{
                    bestLimits: tradingData?.bestLimits!,
                    bestLimitTotal: tradingData?.bestLimitTotal!,
                  }}
                />
            
            </Col>

            <Col
              className={mergeClass('xs-24 sm-24 md-24 xl-6')}
            >
              <Col
                className={mergeClass(
                  'xs-24 sm-24 md-24 xl-6',
                  styles.selfAlign
                )}
              >
                <OptionListMoreData tradingData={tradingData} />
              </Col>
              <Col
                className={mergeClass(
                  'xs-24 sm-24 md-24 xl-6',
                  styles.selfAlign
                )}
              >
                <OptionSecondListMoreData tradingData={tradingData} />
              </Col>
            </Col>
            <Col
              className={mergeClass('xs-24 sm-24 md-24 xl-6', styles.selfAlign)}
            >
              <Row>
                <Col className="xs-24 sm-24">
                  {tradingData == null ? (
                    <Empty />
                  ) : (
                    <OptionCharts tradingData={tradingData} />
                  )}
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
              <FundSymbolInfo
                symbol={tradingData?.optionName as string}
                title="optionSymbolInfo"
              />
              <Row gutter={[0, 20]}>
                <Col className="xs-24 sm-24  order-xl-2 ">
                  {tradingData == null ? (
                    <Empty />
                  ) : (
                    <OptionCharts tradingData={tradingData} />
                  )}
                </Col>
                <Col className="xs-24 sm-24  order-xl-1">
                  <OptionListMoreData tradingData={tradingData} />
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
              <OptionSecondListMoreData tradingData={tradingData} />
            </Col>
            <Col className={'xs-24 sm-24 md-24 xl-12 order-xl-1'}>

                <BestLimits
                  instrumentIsin={instrumentIsin}
                  data={{
                    bestLimits: tradingData?.bestLimits!,
                    bestLimitTotal: tradingData?.bestLimitTotal,
                  }}
                />
          
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  );
};
export default OptinTradingInfo;
