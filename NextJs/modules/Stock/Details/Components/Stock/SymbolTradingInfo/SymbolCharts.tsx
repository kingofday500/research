import { thousondSeparator } from 'helpers/utils/string';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Stock/Details/Context';
import styles from 'public/styles/app/shared/symbol-charts.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';

const SymbolCharts = () => {
  const { t } = useTranslation();
  const { symbolTradingInfo } = useContext(context) ?? {};
  const changeToPercent = (firstValue: number, secondValue: number) => {
    if (!firstValue && !secondValue) {
      return 0;
    }
    const sum = firstValue + secondValue;
    return (firstValue / sum) * 100;
  };
  const calculateThreshold = () => {
    if (!symbolTradingInfo) {
      return { green: 0, red: 0 };
    }

    // Calculate each progress value's difference from yesterday close price
    const greenDiffValue =
      (symbolTradingInfo?.highestPrice ?? 100) -
      (symbolTradingInfo?.closingPriceYesterday ?? 100);
    const redDiffValue =
      (symbolTradingInfo?.lowestPrice ?? 100) -
      (symbolTradingInfo?.closingPriceYesterday ?? 100);

    // Init each progress percent
    let greenPercent = 0;
    let redPercent = 0;

    const highPriceThreshold = symbolTradingInfo?.highPriceThreshold;
    const lowPriceThreshold = symbolTradingInfo?.lowPriceThreshold;

    // Calculate each progress max value
    const progressMax =
      highPriceThreshold && lowPriceThreshold
        ? (highPriceThreshold - lowPriceThreshold) / 2
        : 0;

    // Check if both diffs are positive to show only the green side
    if (greenDiffValue > 0 && redDiffValue > 0)
      greenPercent = (greenDiffValue * 100) / progressMax;
    // Check if both diffs are negative to show only the red side
    else if (greenDiffValue < 0 && redDiffValue < 0)
      redPercent = Math.abs((redDiffValue * 100) / progressMax);
    // Check if yesterday close is between both diffs to show both green and red sides
    else if (greenDiffValue > 0 && redDiffValue < 0) {
      greenPercent = (greenDiffValue * 100) / progressMax;
      redPercent = Math.abs((redDiffValue * 100) / progressMax);
    }

    return { green: greenPercent, red: redPercent };
  };
  const thresholds = calculateThreshold();

  return (
    <div id="symbol-charts" className={styles['symbol-charts']}>
      <Row gutter={[0, 20]} className={styles['row-container']}>
        <Col className="xs-24 sm-24 lg-24">
          <div className={styles['progress-chart-container']}>
            <div className={styles['progress-container']}>
              <span>
                <ManageNumber type='bigNum' value={symbolTradingInfo?.highPriceThreshold} />
              </span>
              <span className={styles['title']}>{t('todayPriceRange')}</span>
              <span>
                <ManageNumber type='bigNum' value={symbolTradingInfo?.lowPriceThreshold} />
              </span>
            </div>
            <Row>
              <Col className="xs-24 sm-24 lg-24">
                <div className={styles['range-chart']}>
                  <Tooltip
                    title={
                      <>
                        <div>
                          {t('highestPriceToday')} :{' '}
                          <ManageNumber type='number' value={symbolTradingInfo?.highestPrice} />

                        </div>
                        <div>
                          {t('lowestPriceToday')} :{' '}
                          <ManageNumber type='number' value={symbolTradingInfo?.lowestPrice} />

                        </div>
                        <div>
                          {t('yesterdayClose')} :{' '}

                          <ManageNumber type='number' value={symbolTradingInfo?.closingPriceYesterday} />

                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-highestprice={symbolTradingInfo?.highestPrice}
                      data-lowestprice={symbolTradingInfo?.lowestPrice}
                      data-closingpriceyesterday={
                        symbolTradingInfo?.closingPriceYesterday
                      }
                    >
                      <progress
                        max={100}
                        className={styles['in']}
                        value={thresholds.green}
                      />
                      <progress
                        max={100}
                        className={styles['out']}
                        value={thresholds.red}
                      />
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
                <ManageNumber type='bigNum' value={symbolTradingInfo?.individualBuyCapital!} />
                <span
                  data-individualbuycount={
                    symbolTradingInfo?.individualBuyCount
                  }
                >
                  {symbolTradingInfo?.individualBuyCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        symbolTradingInfo?.individualBuyCount
                      )}`
                      }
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
                  data-individualsellcount={
                    symbolTradingInfo?.individualSellCount
                  }
                >
                  {symbolTradingInfo?.individualSellCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        symbolTradingInfo?.individualSellCount
                      )}`}
                    >
                      <InfoIcon size={14} />
                    </Tooltip>
                  ) : (
                    ''
                  )}
                </span>
                <ManageNumber type='bigNum' value={symbolTradingInfo?.individualSellCapital!} />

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
                          <ManageNumber type='number' value={symbolTradingInfo?.individualBuyQuantity} />
                        </div>
                        <div>
                          {t('individualSellQuantity')} :{' '}
                          <ManageNumber type='number' value={symbolTradingInfo?.individualSellQuantity} />
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-individualbuyquantity={
                        symbolTradingInfo?.individualBuyQuantity
                      }
                      data-individualsellquantity={
                        symbolTradingInfo?.individualSellQuantity
                      }
                    >
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          value={changeToPercent(
                            symbolTradingInfo?.individualBuyCapital!,
                            symbolTradingInfo?.corporationBuyCapital!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          value={changeToPercent(
                            symbolTradingInfo?.individualSellCapital!,
                            symbolTradingInfo?.corporationSellCapital!
                          )}
                        />
                        {/* <span className={styles["in"]}>
                                                    <span style={{ width: `${changeToPercent(symbolTradingInfo?.individualBuyCapital!, symbolTradingInfo?.individualSellCapital!).firstPercent}%` }} className="color"></span>
                                                </span>
                                                <span className={styles["out"]}>
                                                    <span style={{ width: `${changeToPercent(symbolTradingInfo?.individualBuyCapital!, symbolTradingInfo?.individualSellCapital!).secondPercent}%` }} className="color"></span>
                                                </span> */}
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

                <ManageNumber type='bigNum' value={symbolTradingInfo?.corporationBuyCapital!} />

                <span
                  data-corporationbuycount={
                    symbolTradingInfo?.corporationBuyCount
                  }
                >
                  {symbolTradingInfo?.corporationBuyCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        symbolTradingInfo?.corporationBuyCount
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
                  data-corporationsellcount={
                    symbolTradingInfo?.corporationSellCount
                  }
                >
                  {symbolTradingInfo?.corporationSellCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        symbolTradingInfo?.corporationSellCount
                      )}`}
                    >
                      <InfoIcon size={14} />
                    </Tooltip>
                  ) : (
                    ''
                  )}
                </span>

                <ManageNumber type='bigNum' value={symbolTradingInfo?.corporationSellCapital} />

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

                          <ManageNumber type='number' value={symbolTradingInfo?.corporationBuyQuantity} />

                        </div>
                        <div>
                          {t('corporationSellQuantity')} :{' '}

                          <ManageNumber type='number' value={symbolTradingInfo?.corporationSellQuantity} />

                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-corporationbuyquantity={
                        symbolTradingInfo?.corporationBuyQuantity
                      }
                      data-corporationsellquantity={
                        symbolTradingInfo?.corporationSellQuantity
                      }
                    >
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          value={changeToPercent(
                            symbolTradingInfo?.corporationBuyCapital!,
                            symbolTradingInfo?.individualBuyCapital!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          value={changeToPercent(
                            symbolTradingInfo?.corporationSellCapital!,
                            symbolTradingInfo?.individualSellCapital!
                          )}
                        />
                        {/* <span className={styles["in"]}>
                                                    <span style={{ width: `${changeToPercent(symbolTradingInfo?.corporationBuyCapital!, symbolTradingInfo?.corporationSellCapital!).firstPercent}%` }} className="color"></span>
                                                </span>
                                                <span className={styles["out"]}>
                                                    <span style={{ width: `${changeToPercent(symbolTradingInfo?.corporationBuyCapital!, symbolTradingInfo?.corporationSellCapital!).secondPercent}%` }} className="color"></span>
                                                </span> */}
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
export default SymbolCharts;
