import { navigateToTechnicalAnalysis } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { TrendUp } from 'iconsax-react';
import { UserNoteType } from 'modules/MyNotes/Model';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronDownWithBgIcon from 'modules/Shared/Components/Icons/ChevronDownWithBgIcon';
import ChevronUpWithBgIcon from 'modules/Shared/Components/Icons/ChevronUpWithBgIcon';
import CodalIcon from 'modules/Shared/Components/Icons/CodalIcon';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import TechnologyIcon from 'modules/Shared/Components/Icons/TechnologyIcon';
import InstrumentState from 'modules/Shared/Components/InstrumentState';
import LinkButton from 'modules/Shared/Components/LinkButton';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import MarketTimeLine from 'modules/Shared/Components/MarketTimeLine';
import OperationMenu from 'modules/Shared/Components/OperationMenu';
import UserNoteReview from 'modules/Shared/Components/UserNoteReview';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import context from 'modules/Stock/Details/Context';
import styles from 'public/styles/app/shared/top-info.module.scss';
import {
    memo,
    useContext,
    useState
} from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';


const TopInfo = ({
  innerRef,
  onEventsTabChange,
}: {
  innerRef: any,
  onEventsTabChange?: (tab: string) => void;
}) => {
  const { t } = useTranslation();
  const { optionTopInfo } = useContext(context) ?? {};
  const [openTopInfo, toggleTopInfo] = useState(false);
  const manageAlt = useManegeAltImage('stock');
  const [userNote, setUserNote] = useState<UserNoteType>(null);



  return (
    <div ref={innerRef}>
      <Card
        id="top-info"
        className={mergeClass(
          styles['top-info'],
          styles['stock-top-info'],
          [openTopInfo, styles['top-info-open']]
        )}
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
                        avatarCharacter={optionTopInfo?.symbol ?? ''}
                        src={optionTopInfo?.icon ?? null}
                        width={38}
                        height={38}
                        alt={manageAlt(optionTopInfo?.symbol!)}
                        loading="eager"
                        priority
                      />
                    </Col>
                    <Col
                      className={mergeClass(styles.info, styles['name-info'])}
                    >
                      <h1 className={styles.hx}>{optionTopInfo?.symbol}</h1>
                      <span>|</span>
                      <InstrumentState data={optionTopInfo?.status} />{' '}
                      <UserNoteReview
                        userNote={userNote}
                        setUserNote={setUserNote}
                        id={optionTopInfo?.instrumentIsin as string}
                        title={optionTopInfo?.symbol as string}
                      />
                    </Col>
                  </Row>
                </Col>

                <Col className={mergeClass(styles.companyName, 'xs-24 sm-24')}>
                  <div className={styles['bottom-name-info']}>
                    <span data-e2e-id="companyName">
                      {optionTopInfo?.companyName}
                    </span>
                    <span>|</span>
                    <span data-e2e-id="marketName">
                      {optionTopInfo?.marketName ?? '-'}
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
                disabled={!optionTopInfo?.buyUrl}
                href={optionTopInfo?.buyUrl ?? '#'}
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
                    href: optionTopInfo?.tsetmcURL,
                    as: 'a',
                    target: '_blank',
                    label: <span>TSETMC</span>,
                  },
                  {
                    key: '2',
                    icon: <CodalIcon />,
                    href: optionTopInfo?.codalUrl,
                    as: 'a',
                    target: '_blank',
                    label: t('codal'),
                  },
                  {
                    key: '3',
                    icon: <TrendUp size={18} />,
                    href: navigateToTechnicalAnalysis(
                      optionTopInfo?.instrumentIsin!
                    ),
                    as: 'a',
                    label: t('technicalAnalysisTool'),
                  },
                ]}
                id={optionTopInfo?.instrumentIsin as string}
                title={optionTopInfo?.symbol as string}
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
                      value={optionTopInfo?.lastPrice ?? 0}
                      type="upDownChange"
                      event={WebSocketEvents.stockLastPrice}
                      id={optionTopInfo?.instrumentIsin as string}
                      prop="lastPrice"
                      data-e2e-id="lastPrice"
                    />
                  </span>
                  <span className={styles['price-percent']}>
                    <LiveDataValue
                      type="percent"
                      value={optionTopInfo?.lastPriceChangePercent ?? 0}
                      event={WebSocketEvents.stockLastPrice}
                      id={optionTopInfo?.instrumentIsin as string}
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
                      value={optionTopInfo?.closingPriceToday ?? 0}
                      type="upDownChange"
                      event={WebSocketEvents.stockClosePrice}
                      id={optionTopInfo?.instrumentIsin as string}
                      prop="closePrice"
                      data-e2e-id="closePrice"
                    />
                  </span>
                  <span className={styles['price-percent']}>
                    <LiveDataValue
                      type="percent"
                      value={
                        optionTopInfo?.closingPriceTodayChangePercent ?? 0
                      }
                      event={WebSocketEvents.stockClosePrice}
                      id={optionTopInfo?.instrumentIsin as string}
                      prop="closePriceChangePercent"
                      data-e2e-id="closePriceChangePercent"
                    />
                  </span>
                </div>
              </div>
              <div className={styles['price']}>
                <span
                  className={styles['top-title']}
                >
                  {t('instrumentTradeCapital')}
                </span>
                <div>
                  <span className={styles['price-number']}>
                    <LiveDataValue
                      type="bigNum"
                      value={optionTopInfo?.instrumentTradeCapital ?? 0}
                      event={WebSocketEvents.stockClosePrice}
                      id={optionTopInfo?.instrumentIsin as string}
                      data-e2e-id="instrumentTradeCapital"
                      prop="tradesQuantity" // push
                      options={{
                        hasShadowOnChange: false,
                        directionTooltip: 'bottom',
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
                <span className={styles['top-title']}>
                  {t('optionSumOfOpenPositions')}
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
                      data-e2e-id="optionSumOfOpenPositions"
                      value={optionTopInfo?.optionSumOfOpenPositions}
                    />
                  </span>
                </div>
              </li>
              <li>
                <span className={styles['top-title']}>
                  {t('optionTradeCapital')}
                </span>
                <div>
                  <span className={styles['bignum']}>
                    <ManageNumber
                      type='number'
                      data-e2e-id="optionTradeCapital"
                      value={optionTopInfo?.optionTradeCapital}
                    />
                    {/* {nullValueChecker(optionTopInfo?.affect!, thousondSeparator)} */}
                  </span>
                </div>
              </li>


            </ul>
          </Col>
        </Row>
        <div className={styles.hide_filed_when_collapse}>
          <MarketTimeLine
            data={optionTopInfo?.timeTable}
            status={optionTopInfo?.status!}
          />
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