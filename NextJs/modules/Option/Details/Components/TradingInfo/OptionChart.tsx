import { thousondSeparator } from 'helpers/utils/string';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/shared/symbol-charts.module.scss';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';
import { TradingInfo } from '../../Models';

const OptionCharts = ({ tradingData }: { tradingData: TradingInfo }) => {
  const { t } = useTranslation();
  const changeToPercent = (firstValue: number, secondValue: number) => {
    if (!firstValue && !secondValue) {
      return 0;
    }
    const sum = firstValue + secondValue;
    return (firstValue / sum) * 100;
  };

  return (
    <div id="symbol-charts" className={styles['symbol-charts']}>
      <Row gutter={[0, 20]} className={styles['row-container']}>
        <Col className="xs-24 sm-24 lg-24">
          <div className={styles['progress-chart-container']}>
            <div className={styles['progress-container']}>
              <span className={styles['progress-container-item']}>
                <ManageNumber
                  type='bigNum'
                  value={tradingData?.individualBuyQuantity!}
                />
                <span data-individualbuycount={tradingData?.individualBuyCount}>
                  {tradingData?.individualBuyCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        tradingData?.individualBuyCount
                      )}`}
                    >
                      <InfoIcon size={14} />
                    </Tooltip>
                  ) : (
                    ''
                  )}
                </span>
              </span>
              <span className={styles['title']}>{t('realPerson')}</span>
              <span className={styles['progress-container-item']}>
                <span
                  data-individualsellcount={tradingData?.individualSellQuantity}
                >
                  {tradingData?.individualSellCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        tradingData?.individualSellCount
                      )}`}
                    >
                      <InfoIcon size={14} />
                    </Tooltip>
                  ) : (
                    ''
                  )}
                </span>
                <ManageNumber
                  type='bigNum'
                  value={tradingData?.individualSellQuantity!}
                />
              </span>
            </div>
            <Row>
              <Col className="xs-24 sm-24 lg-24">
                <div className={styles['range-chart']}>
                  <Tooltip
                    title={
                      <>
                        <div>
                          {t('individualBuyQuantity')} :{' '}
                          {thousondSeparator(
                            tradingData?.individualBuyQuantity
                          )}
                        </div>
                        <div>
                          {t('individualSellQuantity')} :{' '}
                          {thousondSeparator(
                            tradingData?.individualSellQuantity
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-individualbuyquantity={
                        tradingData?.individualBuyQuantity
                      }
                      data-individualsellquantity={
                        tradingData?.individualSellQuantity
                      }
                    >
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          value={changeToPercent(
                            tradingData?.individualBuyCount!,
                            tradingData?.corporationBuyCount!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          value={changeToPercent(
                            tradingData?.individualSellCount!,
                            tradingData?.corporationSellCount!
                          )}
                        />
                      </div>
                    </div>
                  </Tooltip>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
        <Col className="xs-24 sm-24 lg-24">
          <div className={styles['progress-chart-container']}>
            <div className={styles['progress-container']}>
              <span className={styles['progress-container-item']}>
              <ManageNumber
                  type='bigNum'
                  value={tradingData?.corporationBuyQuantity!}
                />
                <span
                  data-corporationbuycount={tradingData?.corporationBuyQuantity}
                >
                  {tradingData?.corporationBuyCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        tradingData?.corporationBuyCount
                      )}`}
                    >
                      <InfoIcon size={14} />
                    </Tooltip>
                  ) : (
                    ''
                  )}
                </span>
              </span>
              <span className={styles['title']}>{t('legal')}</span>
              <span className={styles['progress-container-item']}>
                <span
                  data-corporationsellQuantityt={
                    tradingData?.corporationSellQuantity
                  }
                >
                  {tradingData?.corporationSellCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        tradingData?.corporationSellCount
                      )}`}
                    >
                      <InfoIcon size={14} />
                    </Tooltip>
                  ) : (
                    ''
                  )}
                </span>
                <ManageNumber
                  type='bigNum'
                  value={tradingData?.corporationSellQuantity!}
                />
              </span>
            </div>
            <Row>
              <Col className="xs-24 sm-24 lg-24">
                <div className={styles['range-chart']}>
                  <Tooltip
                    title={
                      <>
                        <div>
                          {t('corporationBuyQuantity')} :{' '}
                          {thousondSeparator(
                            tradingData?.corporationBuyQuantity
                          )}
                        </div>
                        <div>
                          {t('corporationSellQuantity')} :{' '}
                          {thousondSeparator(
                            tradingData?.corporationSellQuantity
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-corporationbuyquantity={
                        tradingData?.corporationBuyQuantity
                      }
                      data-corporationsellquantity={
                        tradingData?.corporationSellQuantity
                      }
                    >
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          value={changeToPercent(
                            tradingData?.corporationBuyCount!,
                            tradingData?.individualBuyCount!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          value={changeToPercent(
                            tradingData?.corporationSellCount!,
                            tradingData?.individualSellCount!
                          )}
                        />
                      </div>
                    </div>
                  </Tooltip>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </div>
  );
};
export default OptionCharts;
