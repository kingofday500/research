import { toPersianDate } from 'helpers/utils/date';
import context from 'modules/Fund/EtfLeverage/Context';
import { Col, Row, Tooltip } from 'react-kod';

import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { InfoCircle } from 'iconsax-react';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ClockIcon from 'modules/Shared/Components/Icons/ClockIcon';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import InstrumentState from 'modules/Shared/Components/InstrumentState';
import LinkButton from 'modules/Shared/Components/LinkButton';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useRemoveShadowInHeader from 'modules/Shared/Hooks/useRemoveShadowInHeader';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/top-info-sticky.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

// Type
interface Props {
  isIntersecting: boolean;
  firstRenderRef: boolean;
}

const TopInfoSticky = ({ isIntersecting, firstRenderRef }: Props) => {
  const { topInfo } = useContext(context) ?? {};
  const { t } = useTranslation();
  const manageAlt = useManegeAltImage('fund');

  const manageClass = ` ${styles['top-info-sticky']} ${
    isIntersecting
      ? styles['top-info-sticky-hide']
        : styles['top-info-sticky-show']
  }`;

  useRemoveShadowInHeader(isIntersecting);

  return (
    <div
      className={manageClass}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
      }
    >
      <Row gutter={[10, 0]} className="wrapper-name">
        <Col className="name xs-16">
          <Row gutter={[10, 10]} className={styles.logoWrapper}>
            <Col>
              <div className="logo">
                {!firstRenderRef && (
                  <CustomImage
                    avatar
                    size="small"
                    src={topInfo?.icon ?? null}
                    width={24}
                    height={24}
                    alt={manageAlt(
                      topInfo?.nickName ?? '',
                      topInfo?.name ?? ''
                    )}
                    loading="eager"
                    priority
                  />
                )}
              </div>
            </Col>
            <Col className="xs-16">
              <span className="hx label">
                <ManageNameFund
                  fundData={{ ...topInfo, isEtf: true }}
                  lineClamp={4}
                />
              </span>
            </Col>
           
              <span className={mergeClass(styles['divider'],"only-desktop")}>|</span>
         
            <Col>
              <InstrumentState
                className="only-desktop"
                data={topInfo?.status}
              />
            </Col>
          </Row>
        </Col>
        <Col className="action action-mobile xs-8">
          <div className="price">
            <span className="top-title">{t('lastPrice')}</span>
            <div>
              <span className="price-number">
                <LiveDataValue
                  value={topInfo?.lastPrice ?? 0}
                  type="upDownChange"
                  event={WebSocketEvents.stockLastPrice}
                  id={topInfo?.instrumentIsin as string}
                  prop="lastPrice"
                />
              </span>
              <span className="price-percent">
                <LiveDataValue
                  type="percent"
                  value={topInfo?.lastPriceChangePercent ?? 0}
                  event={WebSocketEvents.stockLastPrice}
                  id={topInfo?.instrumentIsin as string}
                  prop="lastPriceChangePercent"
                />
              </span>
            </div>
          </div>
        </Col>
      </Row>
     
        <div className="vertical-scroll-bar only-desktop">
          <div className="right-prices">
            <div className="price">
              <span className="top-title">{t('lastPrice')}</span>
              <div>
                <span className="price-number">
                  <LiveDataValue
                    value={topInfo?.lastPrice ?? 0}
                    type="upDownChange"
                    event={WebSocketEvents.stockLastPrice}
                    id={topInfo?.instrumentIsin as string}
                    prop="lastPrice"
                  />
                </span>
                <span className="price-percent">
                  <LiveDataValue
                    type="percent"
                    value={topInfo?.lastPriceChangePercent ?? 0}
                    event={WebSocketEvents.stockLastPrice}
                    id={topInfo?.instrumentIsin as string}
                    prop="lastPriceChangePercent"
                  />
                </span>
              </div>
            </div>
            <div className="price">
              <span className="top-title">{t('finalPrice')}</span>
              <div>
                <span className="price-number">
                  <LiveDataValue
                    value={topInfo?.closingPriceToday ?? 0}
                    type="upDownChange"
                    event={WebSocketEvents.stockClosePrice}
                    id={topInfo?.instrumentIsin as string}
                    prop="closePrice"
                  />
                </span>
                <span className="price-percent">
                  {' '}
                  <LiveDataValue
                    type="percent"
                    value={topInfo?.closingPriceTodayChangePercent ?? 0}
                    event={WebSocketEvents.stockClosePrice}
                    id={topInfo?.instrumentIsin as string}
                    prop="closePriceChangePercent"
                  />
                </span>
              </div>
            </div>
            <div className="price">
              <span className="top-title">
                {t('currentCancellationPrice')} | <ClockIcon size={12} /> ”
                {toPersianDate(topInfo?.sellNavPerShareLiveUpdateDateTime!, {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
              <div>
                <span className="price-number">
                  {thousondSeparator(topInfo?.sellNavPerShareLive)}
                </span>
              </div>
            </div>
            <div className="price bubble">
              <span className="top-title">
                {t('bubbleLive')}{' '}
                <Tooltip title={t('priceBubbleTooltip')}>
                  <InfoCircle size={14} />
                </Tooltip>
              </span>
              <div>
                <span>
                  <div className="price-percent">
                    <LiveDataValue
                      value={topInfo?.bubbleLive ?? 0}
                      type="percent"
                      event={WebSocketEvents.stockLastPrice}
                      id={topInfo?.instrumentIsin as string}
                      prop="bl"
                    />
                  </div>
                </span>
              </div>
            </div>
          </div>
        </div>
     
      <div className="action action-desktop">
        <LinkButton
          variant="secondary"
          className={styles['trade-btn']}
          href={topInfo?.buyUrl ?? '#'}
          disabled={!topInfo?.buyUrl}
          target={'_blank'}
        >
          <div className="btn-container">
            <span className="text">
              <RepeatIcon size={12} color="var(--blue)" />
              {t('buySell')}
            </span>
          </div>
        </LinkButton>
      </div>
    </div>
  );
};

export default TopInfoSticky;
