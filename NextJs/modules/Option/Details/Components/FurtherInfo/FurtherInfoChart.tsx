import { thousondSeparator } from 'helpers/utils/string';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/shared/symbol-charts.module.scss';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';
import { FurtherInfo } from '../../Models';

const FurtherInfoCharts = ({ furtherData }: { furtherData: FurtherInfo }) => {
  const { t } = useTranslation();
  //   const { furtherData } = useContext(context) ?? {};
  const changeToPercent = (firstValue: number, secondValue: number) => {
    if (!firstValue && !secondValue) {
      return 0;
    }
    const sum = firstValue + secondValue;
    return (firstValue / sum) * 100;
  };
  const calculateThreshold = () => {
    if (!furtherData) {
      return { green: 0, red: 0 };
    }

    // Calculate each progress value's difference from yesterday close price
    const greenDiffValue =
      (furtherData?.highestPrice ?? 100) -
      (furtherData?.closingPriceYesterday ?? 100);
    const redDiffValue =
      (furtherData?.lowestPrice ?? 100) -
      (furtherData?.closingPriceYesterday ?? 100);

    // Init each progress percent
    let greenPercent = 0;
    let redPercent = 0;

    const highPriceThreshold = furtherData?.highPriceThreshold;
    const lowPriceThreshold = furtherData?.lowPriceThreshold;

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
              <span>{thousondSeparator(furtherData?.highPriceThreshold!)}</span>
              <span className={styles['title']}>{t('todayPriceRange')}</span>
              <span>{thousondSeparator(furtherData?.lowPriceThreshold!)}</span>
            </div>
            <Row>
              <Col className="xs-24 sm-24 lg-24">
                <div className={styles['range-chart']}>
                  <Tooltip
                    title={
                      <>
                        <div>
                          {t('highestPriceToday')} :{' '}
                          {thousondSeparator(furtherData?.highestPrice)}
                        </div>
                        <div>
                          {t('lowestPriceToday')} :{' '}
                          {thousondSeparator(furtherData?.lowestPrice)}
                        </div>
                        <div>
                          {t('yesterdayClose')} :{' '}
                          {thousondSeparator(
                            furtherData?.closingPriceYesterday
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-highestprice={furtherData?.highestPrice}
                      data-lowestprice={furtherData?.lowestPrice}
                      data-closingpriceyesterday={
                        furtherData?.closingPriceYesterday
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
                <ManageNumber
                  type='bigNum'
                  value={furtherData?.individualBuyQuantity!}
                // options={{ inheritColor: true, disablePrefix: true }}
                />
                <span data-individualbuycount={furtherData?.individualBuyCount}>
                  {furtherData?.individualBuyCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        furtherData?.individualBuyCount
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
                  data-individualsellcount={furtherData?.individualSellCount}
                >
                  {furtherData?.individualSellCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        furtherData?.individualSellCount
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

                  value={furtherData?.individualSellQuantity!}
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
                            furtherData?.individualBuyQuantity
                          )}
                        </div>
                        <div>
                          {t('individualSellQuantity')} :{' '}
                          {thousondSeparator(
                            furtherData?.individualSellQuantity
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-individualbuyquantity={
                        furtherData?.individualBuyQuantity
                      }
                      data-individualsellquantity={
                        furtherData?.individualSellQuantity
                      }
                    >
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          value={changeToPercent(
                            furtherData?.individualBuyCount!,
                            furtherData?.corporationBuyCount!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          value={changeToPercent(
                            furtherData?.individualSellCount!,
                            furtherData?.corporationSellCount!
                          )}
                        />
                        {/* <span className={styles["in"]}>
                                                    <span style={{ width: `${changeToPercent(furtherData?.individualBuyCapital!, furtherData?.individualSellCapital!).firstPercent}%` }} className="color"></span>
                                                </span>
                                                <span className={styles["out"]}>
                                                    <span style={{ width: `${changeToPercent(furtherData?.individualBuyCapital!, furtherData?.individualSellCapital!).secondPercent}%` }} className="color"></span>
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
                  value={furtherData?.corporationBuyQuantity!}
                />
                <span
                  data-corporationbuycount={furtherData?.corporationBuyCount}
                >
                  {furtherData?.corporationBuyCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        furtherData?.corporationBuyCount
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
                  data-corporationsellcount={furtherData?.corporationSellCount}
                >
                  {furtherData?.corporationSellCount !== null ? (
                    <Tooltip
                      title={`${t('count')} : ${thousondSeparator(
                        furtherData?.corporationSellCount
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
                  value={furtherData?.corporationSellQuantity!}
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
                            furtherData?.corporationBuyQuantity
                          )}
                        </div>
                        <div>
                          {t('corporationSellQuantity')} :{' '}
                          {thousondSeparator(
                            furtherData?.corporationSellQuantity
                          )}
                        </div>
                      </>
                    }
                  >
                    <div
                      className={styles['chart-side']}
                      data-corporationbuyquantity={
                        furtherData?.corporationBuyQuantity
                      }
                      data-corporationsellquantity={
                        furtherData?.corporationSellQuantity
                      }
                    >
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          value={changeToPercent(
                            furtherData?.corporationBuyCount!,
                            furtherData?.individualBuyCount!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          value={changeToPercent(
                            furtherData?.corporationSellCount!,
                            furtherData?.individualSellCount!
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
export default FurtherInfoCharts;
