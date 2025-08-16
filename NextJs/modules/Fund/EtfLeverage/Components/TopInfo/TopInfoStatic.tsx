import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToTechnicalAnalysis } from 'config/routes';
import { toPersianDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { mergeClass } from 'helpers/utils/string';
import { TrendUp } from 'iconsax-react';
import context from 'modules/Fund/EtfLeverage/Context';
import { UserNoteType } from 'modules/MyNotes/Model';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronDownWithBgIcon from 'modules/Shared/Components/Icons/ChevronDownWithBgIcon';
import ChevronUpWithBgIcon from 'modules/Shared/Components/Icons/ChevronUpWithBgIcon';
import ClockIcon from 'modules/Shared/Components/Icons/ClockIcon';
import CodalIcon from 'modules/Shared/Components/Icons/CodalIcon';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import TechnologyIcon from 'modules/Shared/Components/Icons/TechnologyIcon';
import InstrumentState from 'modules/Shared/Components/InstrumentState';
import LinkButton from 'modules/Shared/Components/LinkButton';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import MarketTimeLine from 'modules/Shared/Components/MarketTimeLine';
import More from 'modules/Shared/Components/More';
import OperationMenu from 'modules/Shared/Components/OperationMenu';
import UserNoteReview from 'modules/Shared/Components/UserNoteReview';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/top-info.module.scss';
import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Tag, Tooltip } from 'react-kod';

interface Props {
  innerRef: Dispatch<SetStateAction<Element | null>>;
}

const TopInfoStatic = ({ innerRef }: Props) => {
  const { t } = useTranslation();
  const { topInfo, nationalCode } = useContext(context) ?? {};
  const [openTopInfo, toggleTopInfo] = useState(false);
  const [userNote, setUserNote] = useState<UserNoteType>(null);
  const scrollToElement = useScrollToElement();
  const manageAlt = useManegeAltImage('fund');

  const handleScroll = (e: any) => {
    e.preventDefault();
    scrollToElement({
      element: 'symbolTradingInfo',
      offset: detectingIsMobile() ? 180 : 120,
    });
  };
  return (
    <div ref={innerRef}>
      <Card
        id="top-info"
        className={mergeClass(styles['top-info'], styles['etf-top-info'], [
          openTopInfo,
          styles['top-info-open'],
        ])}
      >
        <Row gutter={[0, 40]}>
          <Col className="xs-24 sm-24">
            <Row gutter={[10, 20]}>
              <Col className="lg-18 order-lg-0 md-16 order-md-0 sm-16 order-sm-0 xs-24 order-xs-0">
                <div className={styles['name']}>
                  <Row gutter={[20, 20]}>
                    <Col className="xs-24">
                      <div className={styles['info']}>
                        <div className={styles['hx']}>
                          <div className={styles['logo']}>
                            <CustomImage
                              avatar
                              size="medium"
                              src={topInfo?.icon ?? null}
                              width={38}
                              height={38}
                              alt={manageAlt(
                                topInfo?.nickName ?? '',
                                topInfo?.name ?? ''
                              )}
                              loading="eager"
                              priority
                            />
                          </div>
                          <Row>
                            <Col
                              className={` xs-24 sm-24 ${styles.title_status}`}
                            >
                              <ManageNameFund
                                as="h1"
                                fundData={{ ...topInfo, isEtf: true }}
                              />

                              <span className={styles['divider']}>|</span>
                              <InstrumentState data={topInfo?.status} />
                              <UserNoteReview
                                id={nationalCode!}
                                title={`${topInfo?.nickName ?? topInfo?.name}${topInfo?.symbol ? ` (${topInfo?.symbol})` : ''
                                  }`}
                                userNote={userNote}
                                setUserNote={setUserNote}
                              />
                            </Col>
                            <Col className="xs-24 sm-24">
                              <div className={styles['bottom-name-info']}>
                                <span className={styles.textWrapper}>
                                  {t('leverage')} {`(${t('excellent')})`}
                                  <Tag>ETF</Tag>
                                </span>
                                <span>|</span>
                                <span className={styles.textWrapper}>
                                  <span className={styles.updateDate}>
                                    {t('updateDate')}
                                  </span>{' '}
                                  <span data-e2e-id="dateTime">
                                    <span className="only-desktop">
                                      ”
                                      {toPersianDate(topInfo?.dateTime!, {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                      })}
                                    </span>
                                    |{' '}
                                    <span>
                                      {toPersianDate(topInfo?.dateTime!)}
                                    </span>
                                  </span>
                                </span>
                              </div>
                            </Col>
                          </Row>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col className="lg-6 order-lg-1 md-8 order-md-1 sm-8 order-sm-1 xs-24 order-xs-1">
                <div className={styles['action']}>
                  <LinkButton
                    size="medium"
                    variant="secondary"
                    className={styles['trade-btn']}
                    disabled={!topInfo?.buyUrl}
                    href={topInfo?.buyUrl ?? '#'}
                    target={'_blank'}
                  >
                    <div className={styles['btn-container']}>
                      <span className={styles['text']}>
                        <span>
                          <RepeatIcon size={12} color="var(--blue)" />
                        </span>
                        {t('buySell')}
                      </span>
                    </div>
                  </LinkButton>
                  <OperationMenu
                    moreMenuItem={[
                      {
                        key: '1',
                        icon: <TechnologyIcon />,
                        href: topInfo?.tsetmcURL,
                        as: 'a',
                        target: '_blank',
                        label: <span>TSETMC</span>,
                      },
                      {
                        key: '2',
                        icon: <CodalIcon />,
                        href: topInfo?.codalUrl,
                        as: 'a',
                        target: '_blank',
                        label: t('codal'),
                      },
                      {
                        key: '3',
                        icon: <TrendUp size={18} />,
                        as: 'a',
                        href: navigateToTechnicalAnalysis(
                          topInfo?.instrumentIsin!
                        ),
                        label: t('technicalAnalysisTool'),
                      },
                    ]}
                    id={nationalCode!}
                    title={`${topInfo?.name}${topInfo?.symbol ? ` (${topInfo?.symbol})` : ''
                      }`}
                    entityType="fund"
                    userNote={userNote}
                    setUserNote={setUserNote}
                  />
                </div>
              </Col>
              <Col className="xl-14 lg-24 order-lg-2 md-24 order-md-2 sm-24 order-sm-2 xs-24 order-xs-2 ">
                <div className={styles['right-prices']}>
                  <div className={styles.price}>
                    <span className={styles['top-title']}>
                      {t('lastPrice')}
                    </span>
                    <div>
                      <span className={styles['price-number']}>
                        <LiveDataValue
                          value={topInfo?.lastPrice ?? 0}
                          type="upDownChange"
                          event={WebSocketEvents.stockLastPrice}
                          id={topInfo?.instrumentIsin as string}
                          prop="lastPrice"
                          data-e2e-id="lastPrice"
                        />
                      </span>
                      <span className={styles['price-percent']}>
                        <LiveDataValue
                          type="percent"
                          value={topInfo?.lastPriceChangePercent ?? 0}
                          event={WebSocketEvents.stockLastPrice}
                          id={topInfo?.instrumentIsin as string}
                          prop="lastPriceChangePercent"
                          data-e2e-id="lastPriceChangePercent"
                        />
                      </span>
                    </div>
                  </div>
                  <div className={mergeClass(styles.price)}>
                    <span className={styles['top-title']}>
                      {t('finalPrice')}
                    </span>
                    <div>
                      <span className={styles['price-number']}>
                        <LiveDataValue
                          value={topInfo?.closingPriceToday ?? 0}
                          type="upDownChange"
                          event={WebSocketEvents.stockClosePrice}
                          id={topInfo?.instrumentIsin as string}
                          prop="closePrice"
                          data-e2e-id="closePrice"
                        />
                      </span>
                      <span className={styles['price-percent']}>
                        <LiveDataValue
                          type="percent"
                          value={
                            topInfo?.closingPriceTodayChangePercent ?? 0
                          }
                          event={WebSocketEvents.stockClosePrice}
                          id={topInfo?.instrumentIsin as string}
                          prop="closePriceChangePercent"
                          data-e2e-id="closePriceChangePercent"
                        />
                      </span>
                    </div>
                  </div>
                  <div
                    className={mergeClass(
                      styles.price,
                      styles.hide_filed_when_collapse
                    )}
                  >
                    <span className={mergeClass(styles['top-title'])}>
                      {t('currentCancellationPrice')} | <ClockIcon size={12} />{' '}
                      ”
                      <span data-e2e-id={'sellNavPerShareLiveUpdateDateTime'}>
                        {toPersianDate(
                          topInfo?.sellNavPerShareLiveUpdateDateTime!,
                          { hour: '2-digit', minute: '2-digit' }
                        )}
                      </span>
                    </span>
                    <div>
                      <span className={styles['price-number']}>
                        <ManageNumber
                          type='number'
                          value={topInfo?.sellNavPerShareLive}
                          data-e2e-id="sellNavPerShareLive"

                        />
                      </span>
                    </div>
                  </div>
                  <div
                    className={mergeClass(
                      styles['price'],
                      styles['bubble'],
                      styles.hide_filed_when_collapse
                    )}
                  >
                    <span className={styles['top-title']}>
                      {t('bubbleLive')}{' '}
                      <Tooltip title={t('priceBubbleTooltip')}>
                        <InfoIcon size={14} />
                      </Tooltip>
                    </span>
                    <div>
                      <span>
                        <div className={styles['price-percent']}>
                          <LiveDataValue
                            value={topInfo?.bubbleLive ?? 0}
                            type="percent"
                            event={WebSocketEvents.stockLastPrice}
                            id={topInfo?.instrumentIsin as string}
                            prop="bl"
                            data-e2e-id={'bubbleLiveTopInfo'}
                          />
                        </div>
                      </span>
                    </div>
                  </div>
                </div>
              </Col>
              <Col
                className={mergeClass(
                  styles['left-prices'],
                  styles.hide_filed_when_collapse,
                  'vertical-scroll-bar xl-10 lg-24 order-lg-3 md-24 order-md-3 sm-24 order-sm-3 xs-24 order-xs-3'
                )}
              >
                <ul className={styles['info']}>
                  <li>
                    <span className={styles['top-title']}>
                      {t('tradesValue')}
                    </span>
                    <div>
                      <span
                        className={mergeClass(
                          styles['bignum'],
                          styles['profit-share']
                        )}
                      >
                        <LiveDataValue
                          type="bigNum"
                          value={topInfo?.tradeCapital ?? 0}
                          event={WebSocketEvents.stockClosePrice}
                          id={topInfo?.instrumentIsin as string}
                          data-e2e-id="tradeCapitalTopInfo"
                          prop="totalTradeValue"
                          options={{
                            prefix: t('baseCurrency'),
                            // loadWithColor: false,
                            directionTooltip: 'bottom',
                          }}
                        />
                      </span>
                    </div>
                  </li>
                  <li>
                    <span className={styles['top-title']}>
                      {/* <Tooltip title={t('lorem')}>
                        <InfoIcon size={14} />
                      </Tooltip> */}
                      {`${t('stockWeight')} X ${t('leverageFactor')}`}{' '}
                    </span>
                    <div>
                      <span
                        className={mergeClass(
                          styles['bignum'],
                          styles['profit-share']
                        )}
                      >
                        <ManageNumber
                          type='number'
                          value={
                            topInfo?.leverageRatioMultipliedByAssetStructureStockPercent
                          }
                          data-e2e-id="leverageRatioMultipliedByAssetStructureStockPercentTopInfo"
                        />
                      </span>
                    </div>
                  </li>
                  <li>
                    <span className={styles['top-title']}>
                      <Tooltip
                        title={infoDescription.leverage.normalUnitProfitMargin}
                      >
                        <InfoIcon size={14} />
                      </Tooltip>
                      {t('normalUnitProfitMargin')}
                    </span>
                    <div>
                      <span
                        className={mergeClass(
                          styles['bignum'],
                          styles['profit-share']
                        )}
                      >
                        {topInfo?.minimumProfitPercent &&
                          topInfo?.maximumProfitPercent ? (
                          <div className={styles['effectiveProfit_number']}>
                            <span className={styles.yearly_word}>
                              {t('yearly')}
                            </span>
                            <ManageNumber
                              type='number'
                              value={topInfo?.maximumProfitPercent}
                              option={{
                                suffix: '%',
                              }}
                              data-e2e-id="maximumProfitPercentTopInfo"
                            />
                            {t('till')}
                            <ManageNumber
                              type='number'
                              value={topInfo?.minimumProfitPercent}
                              option={{
                                suffix: '%',
                              }}
                              data-e2e-id="minimumProfitPercentTopInfo"
                            />
                          </div>
                        ) : (
                          '-'
                        )}
                      </span>
                    </div>
                  </li>

                  <li className={mergeClass(styles['more-btn-wrapper'], "only-desktop")}>
                    <More onClick={handleScroll}>{t('transactionInfo')}</More>
                  </li>

                </ul>
              </Col>
            </Row>
          </Col>
          <Col
            className={mergeClass(
              'xs-24 sm-24',
              styles.hide_filed_when_collapse
            )}
          >
            <MarketTimeLine
              data={topInfo?.timeTable}
              status={topInfo?.status!}
            />
          </Col>
          {openTopInfo ? (
            <span
              className={mergeClass(styles['btn-collapse'], [
                openTopInfo,
                'btn-rotate',
              ])}
              onClick={() => toggleTopInfo((prev) => !prev)}
            >
              <ChevronUpWithBgIcon />
            </span>
          ) : (
            <span
              className={mergeClass(styles['btn-collapse'], [
                openTopInfo,
                'btn-rotate',
              ])}
              onClick={() => toggleTopInfo((prev) => !prev)}
            >
              <ChevronDownWithBgIcon />
            </span>
          )}
        </Row>
      </Card>
    </div>
  );
};
export default TopInfoStatic;
