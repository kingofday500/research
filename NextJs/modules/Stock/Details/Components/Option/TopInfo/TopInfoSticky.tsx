import { mergeClass } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import InstrumentState from 'modules/Shared/Components/InstrumentState';
import LinkButton from 'modules/Shared/Components/LinkButton';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useRemoveShadowInHeader from 'modules/Shared/Hooks/useRemoveShadowInHeader';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import Context from 'modules/Stock/Details/Context';
import styles from 'public/styles/app/shared/top-info-sticky.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'react-kod';

// Type
interface Props {
  isIntersecting: boolean;
  firstRenderRef: boolean;
}

const TopInfoSticky = ({ isIntersecting, firstRenderRef }: Props) => {
  const { t } = useTranslation();
  const { optionTopInfo } = useContext(Context) ?? {};
  const manageAlt = useManegeAltImage('stock');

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
      <Row gutter={[10, 0]} className={'wrapper-name'}>
        <Col className="name xs-12">
          <Row gutter={[10, 10]} className="center">
            <Col className="xs-4">
              <div className="logo">
                {!firstRenderRef && (
                  <CustomImage
                    avatarCharacter={optionTopInfo?.symbol ?? ''}
                    avatar
                    size="small"
                    src={optionTopInfo?.icon ?? null}
                    width={24}
                    height={24}
                    alt={manageAlt(optionTopInfo?.symbol ?? '')}
                    loading="eager"
                    priority
                  />
                )}
              </div>
            </Col>
            <Col>
              <span className="hx label">{optionTopInfo?.symbol}</span>
            </Col>
            <span className={mergeClass(styles['divider'],"only-desktop")}>|</span>
            <Col>
              <InstrumentState
                className="only-desktop"
                data={optionTopInfo?.status}
              />
            </Col>
          </Row>
        </Col>
        <Col className="action action-mobile xs-8">
          <div className="price">
            <span className="top-title">{t('lastPrice')}</span>
            <div>
              <span className={`${styles.push_counter} price-number`}>
                <LiveDataValue
                  value={optionTopInfo?.lastPrice ?? 0}
                  type="upDownChange"
                  event={WebSocketEvents.stockLastPrice}
                  id={optionTopInfo?.instrumentIsin as string}
                  prop="lastPrice"
                />
              </span>
              <span className="price-percent">
                <LiveDataValue
                  type="percent"
                  value={optionTopInfo?.lastPriceChangePercent ?? 0}
                  event={WebSocketEvents.stockLastPrice}
                  id={optionTopInfo?.instrumentIsin as string}
                  prop="lastPriceChangePercent"
                />
              </span>
            </div>
          </div>
          {/* <Button
            size="small"
            variant="secondary"
            disabled
            className="shop-btn"
          >
            <div className="btn-container">
              <span className="text">
                <span>
                  <RepeatIcon size={12} />
                </span>
                {t('proceedToTrade')}
              </span>
            </div>
          </Button> */}
        </Col>
      </Row>
     
        <Col className="vertical-scroll-bar only-desktop">
          <div className="right-prices">
            <div className="price">
              <span className="top-title">{t('lastPrice')}</span>
              <div>
                <span className={`${styles.push_counter} price-number`}>
                  <LiveDataValue
                    value={optionTopInfo?.lastPrice ?? 0}
                    type="upDownChange"
                    event={WebSocketEvents.stockLastPrice}
                    id={optionTopInfo?.instrumentIsin as string}
                    prop="lastPrice"
                  />
                </span>
                <span className="price-percent">
                  <LiveDataValue
                    type="percent"
                    value={optionTopInfo?.lastPriceChangePercent ?? 0}
                    event={WebSocketEvents.stockLastPrice}
                    id={optionTopInfo?.instrumentIsin as string}
                    prop="lastPriceChangePercent"
                  />
                </span>
              </div>
            </div>
            <div className="price">
              <span className="top-title">{t('finalPrice')}</span>
              <div>
                <span className={`${styles.push_counter} price-number`}>
                  <LiveDataValue
                    value={optionTopInfo?.closingPriceToday ?? 0}
                    type="upDownChange"
                    event={WebSocketEvents.stockClosePrice}
                    id={optionTopInfo?.instrumentIsin as string}
                    prop="closePrice"
                  />
                </span>
                <span className="price-percent">
                  <LiveDataValue
                    type="percent"
                    value={
                      optionTopInfo?.closingPriceTodayChangePercent ?? 0
                    }
                    event={WebSocketEvents.stockClosePrice}
                    id={optionTopInfo?.instrumentIsin as string}
                    prop="closePriceChangePercent"
                  />
                </span>
              </div>
            </div>
            <div className="price">
              <span className="top-title">{t('instrumentTradeCapital')} </span>
              <div>
                <span className="price-number" dir="ltr">
                  <LiveDataValue
                    type="bigNum"
                    value={optionTopInfo?.instrumentTradeCapital ?? 0}
                    event={WebSocketEvents.stockClosePrice}
                    id={optionTopInfo?.instrumentIsin as string}
                    prop="tradesQuantity"
                    options={{
                      prefix: t('stock'),
                      hasShadowOnChange: false,
                      directionTooltip: 'bottom',
                    }}
                  />
                </span>
              </div>
            </div>
          </div>
        </Col>
      
      <div className="action action-desktop">
        <LinkButton
          variant="secondary"
          disabled={!optionTopInfo?.buyUrl}
          href={optionTopInfo?.buyUrl ?? '#'}
          className="shop-btn"
          icon={<RepeatIcon color="currentColor" size={12} />}
          target={'_blank'}
        >
          {t('buySell')}
        </LinkButton>
      </div>
    </div>
  );
};

export default TopInfoSticky;
