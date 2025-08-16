import { mergeClass } from 'helpers/utils/string';
import { UserNoteType } from 'modules/MyNotes/Model';
import CtxOptionDetails from 'modules/Option/Details/CtxOptionDetails';
import ChevronDownWithBgIcon from 'modules/Shared/Components/Icons/ChevronDownWithBgIcon';
import ChevronUpWithBgIcon from 'modules/Shared/Components/Icons/ChevronUpWithBgIcon';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import More from 'modules/Shared/Components/More';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { OptionEnum } from 'modules/Shared/Models/option';
import styles from 'public/styles/app/option/details/top-info-option.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';
import Access from './Access';
import AvatarInfo from './AvatarInfo';

const TopInfoStatic = ({ innerRef }: { innerRef: any }) => {
  const { t } = useTranslation();
  const { topInfo, instrumentIsin } = useContext(CtxOptionDetails) ?? {};
  const manageAlt = useManegeAltImage('stock');
  const [userNote, setUserNote] = useState<UserNoteType>(null);

  const [openTopInfo, toggleTopInfo] = useState(false);
  return (
    <div ref={innerRef}>
      <Card
        id="top-info"
        className={mergeClass(
          styles.wrapper,
          [openTopInfo, styles.topInfoOpen],
        )}
      >
        <Row gutter={[0, 20]}>
          <Col
            className={mergeClass(styles.wrapperFirstSection, 'xs-24 sm-24 xl-24')}
          >
            <AvatarInfo
              data={{
                name: topInfo?.optionName,
                type: topInfo?.optionType ? topInfo?.optionType === OptionEnum.buy ? t("buyOption") : t("sellOption") : "-",
                alt: manageAlt(topInfo?.optionName!),
                status: topInfo?.status,
                imgUrl: topInfo?.icon,
                id: instrumentIsin,
                companyName: topInfo?.companyName,
                marketName: topInfo?.marketName,
                updateTime: topInfo?.updateTime,
              }}
              setUserNote={setUserNote}
              userNote={userNote}
            />
            <Access
              setUserNote={setUserNote}
              userNote={userNote}
              data={{
                // codalUrl: topInfo?.codalUrl!,
                instrumentIsin: instrumentIsin!,
                optionName: topInfo?.optionName!,
                tsetmcURL: topInfo?.tsetmcURL!,
                buyUrl: topInfo?.buyUrl,
              }}
            />
          </Col>
          <Col
            className={mergeClass(styles.wrapperFirstSection, 'xs-24 sm-24 xl-24')}
          >
            <Row gutter={[20, 20]}>
              <Col className="lg-11 order-lg-2 md-24 order-md-2 sm-24 order-sm-2 xs-24 order-xs-1">
                <div className={styles.rightPrices}>
                  <div className={styles.price}>
                    <span className={styles.topTitle}>
                      {t('lastPrice')}
                    </span>
                    <div>
                      <span
                        className={styles.priceNumber}
                      >
                        <LiveDataValue
                          value={topInfo?.lastPrice ?? 0}
                          type="upDownChange"
                          event={WebSocketEvents.stockLastPrice}
                          id={instrumentIsin as string}
                          prop="lastPrice"
                          data-e2e-id="lastPrice"
                        />
                      </span>
                      <span className={styles.pricePercent}>
                        <LiveDataValue
                          type="percent"
                          value={topInfo?.lastPriceChangePercent ?? 0}
                          event={WebSocketEvents.stockLastPrice}
                          id={instrumentIsin as string}
                          prop="lastPriceChangePercent"
                          data-e2e-id="lastPriceChangePercent"
                        />
                      </span>
                    </div>
                  </div>
                  <div className={styles.price}>
                    <span className={styles.topTitle}>
                      {t('finalPrice')}
                    </span>
                    <div>
                      <span
                        className={styles.
                          priceNumber}
                      >
                        <LiveDataValue
                          value={topInfo?.closingPriceToday ?? 0}
                          type="upDownChange"
                          event={WebSocketEvents.stockClosePrice}
                          id={instrumentIsin as string}
                          prop="closePrice"
                          data-e2e-id="closePrice"
                        />
                      </span>
                      <span className={styles.pricePercent}>
                        <LiveDataValue
                          type="percent"
                          value={
                            topInfo?.closingPriceTodayChangePercent ?? 0
                          }
                          event={WebSocketEvents.stockClosePrice}
                          id={instrumentIsin as string}
                          prop="closePriceChangePercent"
                          data-e2e-id="closePriceChangePercent"
                        />
                      </span>
                    </div>
                  </div>
                  <div className={styles.price}>
                    <span className={styles.topTitle}>
                      {t('priceApplied')}
                    </span>
                    <div>
                      <span
                        className={styles.priceNumber}
                      >
                        <ManageNumber
                          type='number'
                          value={topInfo?.strikePrice}
                          data-e2e-id="priceApplied"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </Col>
              <Col
                className={mergeClass(
                  styles.leftPrices,
                  styles.hideFiledWhenCollapse,
                  'lg-13 order-lg-2 md-24 order-md-2 sm-24 order-sm-2 xs-24 order-xs-2'
                )}
              >
                <div className={mergeClass(styles.info, styles.textLeft)}>
                  <div className={styles.price}>
                    <span className={styles.topTitle}>{t('tradesValue')}</span>
                    <div>
                      <span className={mergeClass(styles.middleSizeNum, styles.profitShare)}>
                        <LiveDataValue
                          type="bigNum"
                          value={topInfo?.tradeCapital}
                          event={WebSocketEvents.stockClosePrice}
                          id={instrumentIsin as string}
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
                  </div>

                  <div className={styles.price}>
                    <span className={styles.topTitle}>{t('tradesCount')}</span>
                    <div>
                      <span className={mergeClass(styles.middleSizeNum, styles.profitShare)}>
                        <LiveDataValue
                          type="simple"
                          value={topInfo?.tradeQuantity}
                          event={WebSocketEvents.stockClosePrice}
                          id={instrumentIsin as string}
                          data-e2e-id="tradeCapital"
                          prop="tradesNumber"
                          options={{
                            hasShadowOnChange: false,
                            directionTooltip: 'bottom',
                          }}
                        />
                      </span>
                    </div>
                  </div>
                  <div className={styles.price}>
                    <span className={styles.topTitle}>{t('changeOpenPositions')}</span>

                    <div>
                      <span
                        className={styles.middleSizeNum}
                      >
                        <ManageNumber
                          type='number'
                          value={topInfo?.differenceValue}
                          data-e2e-id="changeOpenPositions"

                        />
                      </span>
                      <span className={styles.pricePercent}>
                        <ManageNumber
                          type='number'
                          value={topInfo?.differencePercentage}
                          data-e2e-id="changeOpenPositionsPercentage"
                          option={{
                            suffix: '%',
                          }}
                        />
                      </span>
                    </div>
                  </div>


                  <div className={styles.moreBtnWrapper}>
                    <More />
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
        {openTopInfo ? (
          <span
            className={mergeClass(styles.btnCollapse, [
              openTopInfo,
              'btn-rotate',
            ])}
            onClick={() => toggleTopInfo((prev) => !prev)}
          >
            <ChevronUpWithBgIcon />
          </span>
        ) : (
          <span
            className={mergeClass(styles.btnCollapse, [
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

export default TopInfoStatic;
