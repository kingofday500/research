import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToTechnicalAnalysis } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { mergeClass } from 'helpers/utils/string';
import { TrendUp } from 'iconsax-react';
import { UserNoteType } from 'modules/MyNotes/Model';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronDownWithBgIcon from 'modules/Shared/Components/Icons/ChevronDownWithBgIcon';
import ChevronUpWithBgIcon from 'modules/Shared/Components/Icons/ChevronUpWithBgIcon';
import CodalIcon from 'modules/Shared/Components/Icons/CodalIcon';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import TechnologyIcon from 'modules/Shared/Components/Icons/TechnologyIcon';
import InstrumentState from 'modules/Shared/Components/InstrumentState';
import LinkButton from 'modules/Shared/Components/LinkButton';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import MarketTimeLine from 'modules/Shared/Components/MarketTimeLine';
import More from 'modules/Shared/Components/More';
import OperationMenu from 'modules/Shared/Components/OperationMenu';
import UserNoteReview from 'modules/Shared/Components/UserNoteReview';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import context from 'modules/Stock/Details/Context';
import styles from 'public/styles/app/shared/top-info.module.scss';
import { MouseEvent, memo, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Tooltip } from 'react-kod';

const TopInfo = ({
  innerRef,
  onEventsTabChange,
}: {
  innerRef: any;
  onEventsTabChange: (tab: string) => void;
}) => {
  const { t } = useTranslation();
  const { topInfo } = useContext(context) ?? {};
  const [openTopInfo, toggleTopInfo] = useState(false);

  const manageAlt = useManegeAltImage('stock');
  const [userNote, setUserNote] = useState<UserNoteType>(null);
  const scrollToElement = useScrollToElement();
  const handleScroll = (e: MouseEvent) => {
    e.preventDefault();
    scrollToElement({
      element: 'symbol-trading-info',
      offset: detectingIsMobile() ? 180 : 120,
    });
  };
  const handleScrollEvents = (e: MouseEvent) => {
    e.preventDefault();
    onEventsTabChange('upComingEvent');
    scrollToElement({
      element: 'events-section',
      offset: detectingIsMobile() ? 180 : 120,
    });
  };

  return (
    <div ref={innerRef}>
      <Card
        id="top-info"
        className={mergeClass(styles['top-info'], styles['stock-top-info'], [
          openTopInfo,
          styles['top-info-open'],
        ])}
      >
        <Row gutter={[10, 20]}>
          <Col className="lg-18 order-lg-0 md-18 order-md-0 xs-24 order-xs-0">
            <div className={styles.name}>
              <Row>
                <Col className="xs-24 sm-24">
                  <Row gutter={10}>
                    <Col className={styles.logo}>
                      <CustomImage
                        avatar
                        size="medium"
                        avatarCharacter={topInfo?.symbol ?? ''}
                        src={topInfo?.icon ?? null}
                        width={38}
                        height={38}
                        alt={manageAlt(topInfo?.symbol!)}
                        loading="eager"
                        priority
                      />
                    </Col>
                    <Col
                      className={mergeClass(styles.info, styles['name-info'])}
                    >
                      <h1 className={styles.hx}>{topInfo?.symbol}</h1>
                      <span>|</span>
                      <InstrumentState data={topInfo?.status} />{' '}
                      <UserNoteReview
                        userNote={userNote}
                        setUserNote={setUserNote}
                        id={topInfo?.instrumentIsin as string}
                        title={topInfo?.symbol as string}
                      />
                    </Col>
                  </Row>
                </Col>

                <Col className={mergeClass(styles.companyName, 'xs-24 sm-24')}>
                  <div className={styles['bottom-name-info']}>
                    <span data-e2e-id="companyName">
                      {topInfo?.companyName}
                    </span>
                    <span>|</span>
                    <span data-e2e-id="marketName">
                      {topInfo?.marketName ?? '-'}
                    </span>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
          <Col className="lg-6 order-lg-1 md-6  sm-24  xs-24 ">
            <div className={styles['action']}>
              <LinkButton
                size="medium"
                variant="secondary"
                className={styles['trade-btn']}
                target={'_blank'}
                disabled={!topInfo?.buyUrl}
                href={topInfo?.buyUrl ?? '#'}
                icon={<RepeatIcon color="currentColor" size={12} />}
              >
                {t('buySell')}
              </LinkButton>
              <OperationMenu
                moreMenuItem={[
                  {
                    key: '1',
                    // color:"var(--red)",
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
                    href: navigateToTechnicalAnalysis(topInfo?.instrumentIsin!),
                    as: 'a',
                    label: t('technicalAnalysisTool'),
                  },
                ]}
                id={topInfo?.instrumentIsin as string}
                title={topInfo?.symbol as string}
                entityType="stock"
                userNote={userNote}
                setUserNote={setUserNote}
              />
            </div>
          </Col>
          <Col className=" lg-11 order-lg-2 md-24 order-md-2 sm-24 order-sm-2 xs-24 order-xs-1">
            <div className={styles['right-prices']}>
              <div className={styles['price']}>
                <span className={styles['top-title']}>{t('lastPrice')}</span>
                <div>
                  <span
                    className={`${styles['price-number']} ${styles.push_counter}`}
                  >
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
              <div className={styles['price']}>
                <span className={styles['top-title']}>{t('finalPrice')}</span>
                <div>
                  <span
                    className={`${styles['price-number']} ${styles.push_counter}`}
                  >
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
                      value={topInfo?.closingPriceTodayChangePercent ?? 0}
                      event={WebSocketEvents.stockClosePrice}
                      id={topInfo?.instrumentIsin as string}
                      prop="closePriceChangePercent"
                      data-e2e-id="closePriceChangePercent"
                    />
                  </span>
                </div>
              </div>
              <div className={styles['price']}>
                <span
                  className={mergeClass(
                    styles['top-title'],
                    styles['sus-volume']
                  )}
                >
                  {t('tradesVolume')}
                  {topInfo?.isSuspiciousValue ? (
                    <span className={'red'}>({t('suspicious')})</span>
                  ) : null}
                </span>
                <div>
                  <span className={styles['price-number']}>
                    <LiveDataValue
                      type="bigNum"
                      value={topInfo?.tradeQuantity ?? 0}
                      event={WebSocketEvents.stockClosePrice}
                      id={topInfo?.instrumentIsin as string}
                      data-e2e-id="tradeQuantity"
                      prop="tradesQuantity"
                      options={{
                        hasShadowOnChange: false,
                        directionTooltip: 'bottom',
                        prefixTooltip: t('stock'),
                      }}
                    />
                  </span>
                </div>
              </div>
            </div>
          </Col>
          <Col
            className={mergeClass(
              styles['left-prices'],
              styles.hide_filed_when_collapse,
              'lg-13 order-lg-2 md-24 order-md-2 sm-24 order-sm-2 xs-24 order-xs-2'
            )}
          >
            <ul className={mergeClass(styles['info'], styles['text-left'])}>
              <li>
                <span className={styles['top-title']}>{t('tradesValue')}</span>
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
                      data-e2e-id="tradeCapital"
                      prop="totalTradeValue"
                      options={{
                        prefix: t('baseCurrency'),
                        hasShadowOnChange: false,
                        directionTooltip: 'bottom',
                      }}
                    />
                  </span>
                </div>
              </li>
              <li>
                <span className={styles['top-title']}>
                  {t('effectOnIndex')}
                </span>
                <div>
                  <span className={styles['bignum']}>
                    <ManageNumber
                      type="number"
                      data-e2e-id="affect"
                      value={topInfo?.affect}
                    />
                    {/* {nullValueChecker(topInfo?.affect!, thousondSeparator)} */}
                  </span>
                </div>
              </li>

              <li className={styles.cursor} onClick={handleScrollEvents}>
                <span className={styles['top-title']}>
                  <Tooltip title={infoDescription.upComingEvent}>
                    <InfoIcon size={14} />
                  </Tooltip>
                  {t('upComingEvent')}
                </span>
                <div>
                  {topInfo?.upComingEvent ? (
                    <div data-e2e-id="upComingEventTopInfo">
                      {' '}
                      <span className={styles['bignum']}>
                        {new Intl.DateTimeFormat('fa', {
                          month: 'short',
                          year: 'numeric',
                        }).format(new Date(topInfo?.upComingEvent!))}
                      </span>
                      <span className={styles['bignum']}>
                        {new Intl.DateTimeFormat('fa', {
                          day: 'numeric',
                        }).format(new Date(topInfo?.upComingEvent!))}
                      </span>
                    </div>
                  ) : (
                    '-'
                  )}
                </div>
              </li>

              <li
                className={mergeClass(
                  styles['more-btn-wrapper'],
                  'only-desktop'
                )}
              >
                <More onClick={handleScroll} />
              </li>
            </ul>
          </Col>
        </Row>
        <div className={styles.hide_filed_when_collapse}>
          <MarketTimeLine data={topInfo?.timeTable} status={topInfo?.status!} />
        </div>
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
      </Card>
    </div>
  );
};
export default memo(TopInfo);
