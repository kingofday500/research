import { thousondSeparator } from 'helpers/utils/string';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/shared/symbol-charts.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';

const SymbolCharts = () => {
  const { t } = useTranslation();
  const { symbolTradingInfo } = useContext(IndustryDetailsContext) ?? {};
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
      (symbolTradingInfo?.stockPositiveCount ?? 100) /
      (symbolTradingInfo?.stockCount ?? 100);
    const redDiffValue =
      (symbolTradingInfo?.stockNegativeCount ?? 100) /
      (symbolTradingInfo?.stockCount ?? 100);

    // Init each progress percent
    let greenPercent = 0;
    let redPercent = 0;

    // Check if both diffs are positive to show only the green side
    if (greenDiffValue > 0 && redDiffValue > 0)
      greenPercent = greenDiffValue * 100;
    // Check if both diffs are negative to show only the red side
    else if (greenDiffValue < 0 && redDiffValue < 0)
      redPercent = Math.abs(redDiffValue * 100);
    // Check if yesterday close is between both diffs to show both green and red sides
    else if (greenDiffValue > 0 && redDiffValue < 0) {
      greenPercent = greenDiffValue * 100;
      redPercent = Math.abs(redDiffValue * 100);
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
              <span className={styles['progress-container-item']}>
                <ManageNumber
                  type='bigNum'
                  value={symbolTradingInfo?.stockPositiveCount!}

                />
              </span>
              <span className={styles['title']}>
                {' '}
                {t('positiveAndNegativeShares')}
              </span>
              <span className={styles['progress-container-item']}>
                <ManageNumber
                  type='bigNum'
                  value={symbolTradingInfo?.stockNegativeCount!}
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
                          {t('positiveShares')} :{' '}
                          {thousondSeparator(
                            symbolTradingInfo?.stockPositiveCount
                          )}
                        </div>
                        <div>
                          {t('negativeShares')} :{' '}
                          {thousondSeparator(
                            symbolTradingInfo?.stockNegativeCount
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-individualbuyquantity={
                        symbolTradingInfo?.stockPositiveCount
                      }
                      data-individualsellquantity={
                        symbolTradingInfo?.stockNegativeCount
                      }
                    >
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          value={changeToPercent(
                            symbolTradingInfo?.stockPositiveCount!,
                            symbolTradingInfo?.stockCount!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          value={changeToPercent(
                            symbolTradingInfo?.stockNegativeCount!,
                            symbolTradingInfo?.stockCount!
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
                <ManageNumber
                  type='bigNum'
                  value={symbolTradingInfo?.individualBuyCapital!}
                />
              </span>
              <span className={styles['title']}>{t('realValue')}</span>
              <span className={styles['progress-container-item']}>
                <ManageNumber
                  type='bigNum'
                  value={symbolTradingInfo?.individualSellCapital!}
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
                          {t('individualBuyQuality')} :{' '}
                          {thousondSeparator(
                            symbolTradingInfo?.individualBuyCapital
                          )}
                        </div>
                        <div>
                          {t('individualSellQuality')} :{' '}
                          {thousondSeparator(
                            symbolTradingInfo?.individualSellCapital
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-individualbuyquantity={
                        symbolTradingInfo?.individualBuyCapital
                      }
                      data-individualsellquantity={
                        symbolTradingInfo?.individualSellCapital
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
                <ManageNumber
                  type='bigNum'
                  value={symbolTradingInfo?.corporationBuyCapital!}
                />
              </span>
              <span className={styles['title']}>{t('legalValue')}</span>
              <span className={styles['progress-container-item']}>
                <ManageNumber
                  type='bigNum' value={symbolTradingInfo?.corporationSellCapital!}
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
                          {t('corporationBuyQuality')} :{' '}
                          {thousondSeparator(
                            symbolTradingInfo?.corporationBuyCapital
                          )}
                        </div>
                        <div>
                          {t('corporationSellQuality')} :{' '}
                          {thousondSeparator(
                            symbolTradingInfo?.corporationSellCapital
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-corporationbuyquantity={
                        symbolTradingInfo?.corporationSellCapital
                      }
                      data-corporationsellquantity={
                        symbolTradingInfo?.corporationSellCapital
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
