import { thousondSeparator } from 'helpers/utils/string';
import { SymbolTradingInfo } from 'modules/Fund/Shared/Models';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/shared/symbol-charts.module.scss';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';

const FundSymbolCharts = ({ data }: { data: SymbolTradingInfo }) => {
  const { t } = useTranslation();

  const changeToPercent = (firstValue: number, secondValue: number) => {
    if (!firstValue && !secondValue) {
      return 0;
    }
    const sum = firstValue + secondValue;
    return (firstValue / sum) * 100;
  };
  const calculateThreshold = () => {
    if (!data) {
      return { green: 0, red: 0 };
    }

    // Calculate each progress value's difference from yesterday close price
    const greenDiffValue =
      (data?.highestPrice ?? 100) - (data?.closingPriceYesterday ?? 100);
    const redDiffValue =
      (data?.lowestPrice ?? 100) - (data?.closingPriceYesterday ?? 100);

    // Init each progress percent
    let greenPercent = 0;
    let redPercent = 0;

    const highPriceThreshold = data?.highPriceThreshold;
    const lowPriceThreshold = data?.lowPriceThreshold;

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
      <Row className={styles['row-container']}>
        <Col className="xs-24 sm-24 md-24 lg-24">
          <div className={styles['progress-chart-container']}>
            <div className={styles['progress-container']}>
              <span>{thousondSeparator(data?.highPriceThreshold)}</span>
              <span className={styles['title']}>{t('todayPriceRange')}</span>
              <span>{thousondSeparator(data?.lowPriceThreshold)}</span>
            </div>
            <Row>
              <Col className="xs-24 sm-24 md-24 lg-24">
                <div className={styles['range-chart']}>
                  <Tooltip
                    title={
                      <>
                        <div>
                          {t('highestPriceToday')} :{' '}
                          {thousondSeparator(data?.highestPrice)}
                        </div>
                        <div>
                          {t('lowestPriceToday')} :{' '}
                          {thousondSeparator(data?.lowestPrice)}
                        </div>
                        <div>
                          {t('yesterdayClose')} :{' '}
                          {thousondSeparator(data?.closingPriceYesterday)}
                        </div>
                      </>
                    }
                  >
                    <div className={styles['chart-side']}>
                      <progress
                        max={100}
                        className={styles['in']}
                        data-e2e-id="closingPriceYesterdayMax"
                        value={thresholds.green}
                      />
                      <progress
                        max={100}
                        data-e2e-id="closingPriceYesterdayMin"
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
        <Col className="xs-24 sm-24 md-24 lg-24">
          <div className={styles['progress-chart-container']}>
            <div className={styles['progress-container']}>
              <span className={styles['progress-container-item']}>
                <ManageNumber
                  type='number'
                  value={data?.individualBuyCapital ?? 0}
                />
                {data?.individualBuyCount !== null ? (
                  <Tooltip
                    title={`${t('count')} : ${thousondSeparator(
                      data?.individualBuyCount
                    )}`}
                  >
                    <InfoIcon size={14} />
                  </Tooltip>
                ) : (
                  ''
                )}
              </span>
              <span className={styles['title']}>{t('realPerson')}</span>
              <span className={styles['progress-container-item']}>
                {data?.individualSellCount !== null ? (
                  <Tooltip
                    title={`${t('count')} : ${thousondSeparator(
                      data?.individualSellCount
                    )}`}
                  >
                    <InfoIcon size={14} />
                  </Tooltip>
                ) : (
                  ''
                )}
                <ManageNumber
                  type='number'
                  value={data?.individualSellCapital ?? 0}
                />
              </span>
            </div>
            <Row>
              <Col className="xs-24 sm-24 md-24 lg-24">
                <div className={styles['range-chart']}>
                  <Tooltip
                    title={
                      <>
                        <div>
                          {t('individualBuyQuantity')} :{' '}
                          {thousondSeparator(data?.individualBuyQuantity)}
                        </div>
                        <div>
                          {t('individualSellQuantity')} :{' '}
                          {thousondSeparator(data?.individualSellQuantity)}
                        </div>
                      </>
                    }
                  >
                    <div className={styles['chart-side']}>
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          data-e2e-id="realPersonMax"
                          value={changeToPercent(
                            data?.individualBuyCapital!,
                            data?.corporationBuyCapital!
                          )}
                        />
                        {/* <span className="in">
                                            <span style={{ width: `${changeToPercent(data?.individualBuyCapital!, data?.individualSellCapital!).firstPercent}%` }} className="color"></span>
                                        </span> */}
                        <progress
                          max={100}
                          className={styles['out']}
                          data-e2e-id="realPersonMin"
                          value={changeToPercent(
                            data?.individualSellCapital!,
                            data?.corporationSellCapital!
                          )}
                        />
                        {/* <span className="out">
                                            <span style={{ width: `${changeToPercent(data?.individualBuyCapital!, data?.individualSellCapital!).secondPercent}%` }} className="color"></span>
                                        </span> */}
                      </div>
                    </div>
                  </Tooltip>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
        <Col className="xs-24 sm-24  md-24 lg-24">
          <div className={styles['progress-chart-container']}>
            <div className={styles['progress-container']}>
              <span className={styles['progress-container-item']}>
                <ManageNumber
                  type='number'
                  value={data?.corporationBuyCapital!}
                />
                {data?.corporationBuyCount !== null ? (
                  <Tooltip
                    title={`${t('count')} : ${thousondSeparator(
                      data?.corporationBuyCount
                    )}`}
                  >
                    <InfoIcon size={14} />
                  </Tooltip>
                ) : (
                  ''
                )}
              </span>
              <span className={styles['title']}>{t('legal')}</span>
              <span className={styles['progress-container-item']}>
                {data?.corporationSellCount !== null ? (
                  <Tooltip
                    title={`${t('count')} : ${thousondSeparator(
                      data?.corporationSellCount
                    )}`}
                  >
                    <InfoIcon size={14} />
                  </Tooltip>
                ) : (
                  ''
                )}
                <ManageNumber
                  type='number'
                  value={data?.corporationSellCapital!}
                />
              </span>
            </div>
            <Row>
              <Col className="xs-24 sm-24  md-24 lg-24">
                <div className={styles['range-chart']}>
                  <Tooltip
                    title={
                      <>
                        <div>
                          {t('corporationBuyQuantity')} :{' '}
                          {thousondSeparator(data?.corporationBuyQuantity)}
                        </div>
                        <div>
                          {t('corporationSellQuantity')} :{' '}
                          {thousondSeparator(data?.corporationSellQuantity)}
                        </div>
                      </>
                    }
                  >
                    <div className={styles['chart-side']}>
                      <div className={styles['custom-chart']}>
                        <progress
                          max={100}
                          className={styles['in']}
                          data-e2e-id="legalMax"
                          value={changeToPercent(
                            data?.corporationBuyCapital!,
                            data?.individualBuyCapital!
                          )}
                        />
                        <progress
                          max={100}
                          className={styles['out']}
                          data-e2e-id="legalMin"
                          value={changeToPercent(
                            data?.corporationBuyCapital!,
                            data?.individualSellCapital!
                          )}
                        />
                        {/* <span className="in">
                                            <span style={{ width: `${changeToPercent(data?.etfInfo?.corporationBuyCapital!, data?.etfInfo?.corporationSellCapital!).firstPercent}%` }} className="color"></span>
                                        </span>
                                        <span className="out">
                                            <span style={{ width: `${changeToPercent(data?.etfInfo?.corporationBuyCapital!, data?.etfInfo?.corporationSellCapital!).secondPercent}%` }} className="color"></span>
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
export default FundSymbolCharts;
