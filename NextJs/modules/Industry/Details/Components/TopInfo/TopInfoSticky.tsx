import nullValueChecker from 'helpers/utils/nullValueChecker';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { IndustryDetailsContext } from 'modules/Industry/Details/Context';
import CustomImage from 'modules/Shared/Components/CustomImage';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useRemoveShadowInHeader from 'modules/Shared/Hooks/useRemoveShadowInHeader';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/top-info-sticky.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'react-kod';

// Type
interface Props {
  isIntersecting: boolean;
}

const TopInfoSticky = ({ isIntersecting }: Props) => {
  const { t } = useTranslation();
  const { topInfo } = useContext(IndustryDetailsContext) ?? {};
  const manageAlt = useManegeAltImage('industry');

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
      <Row gutter={[10, 10]} className={'wrapper-name'}>
        <Col className="name xs-12">
          <Row gutter={[10, 10]} className="center">
            <Col className="xs-4">
              <div className="logo">
                {!isIntersecting && (
                  <CustomImage
                    // avatarCharacter={topInfo?.symbol ?? ''}
                    avatar
                    size="small"
                    src={topInfo?.icon ?? null}
                    width={24}
                    height={24}
                    alt={"manageAlt(topInfo?.symbol ?? '')"}
                  />
                )}
              </div>
            </Col>
            <Col className="xs-4">
              <span className="hx label">{topInfo?.name}</span>
            </Col>
           <span className={mergeClass(styles['divider'],"only-desktop") }>|</span>
          </Row>
        </Col>
        <Col className="action action-mobile xs-8">
          <div className="price">
            <span className="top-title">{t('industryIndex')}</span>
            <div>
              <span
                className={`${styles['price-number']} ${styles.push_counter}`}
              >
                <LiveDataValue
                  value={topInfo?.last ?? 0}
                  type="upDownChange"
                  event={WebSocketEvents.stockLastPrice}
                  id={topInfo?.isin as string}
                  prop="industryIndex"
                />
              </span>
              <span className={styles['price-percent']}>
                {/* <LiveDataValue 
                      value={topInfo?.changeAmount ?? 0}
                      type="upDownChange"
                      event={WebSocketEvents.stockLastPrice}
                      id={topInfo?.isin as string}
                      prop="changeAmount"
                    /> */}
                <LiveDataValue
                  type="percent"
                  value={
                    topInfo?.changePercentageRelativeToPreviousDay ?? 0
                  }
                  event={WebSocketEvents.stockLastPrice}
                  id={topInfo?.isin as string}
                  prop="lastPriceChangePercent"
                />
              </span>
            </div>
          </div>
          {/* <div className="price">
            <span className="top-title">{t('lastPrice')}</span>
            <div>
              <span className={`${styles.push_counter} price-number`}>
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
          </div> */}
        </Col>
      </Row>
        <Col className="vertical-scroll-bar only-desktop">
          <div className="right-prices">
            <div className="price">
              <span className="top-title">{t('industryIndex')}</span>
              <div>
                <span
                  className={`${styles['price-number']} ${styles.push_counter}`}
                >
                  <LiveDataValue
                    value={topInfo?.last ?? 0}
                    type="upDownChange"
                    event={WebSocketEvents.stockLastPrice}
                    id={topInfo?.isin as string}
                    prop="industryIndex"
                  />
                </span>
                <span className={styles['price-percent']}>
                  {/* <LiveDataValue 
                      value={topInfo?.changeAmount ?? 0}
                      type="upDownChange"
                      event={WebSocketEvents.stockLastPrice}
                      id={topInfo?.isin as string}
                      prop="changeAmount"
                    /> */}
                  <LiveDataValue
                    type="percent"
                    value={
                      topInfo?.changePercentageRelativeToPreviousDay ?? 0
                    }
                    event={WebSocketEvents.stockLastPrice}
                    id={topInfo?.isin as string}
                    prop="lastPriceChangePercent"
                  />
                </span>
              </div>
            </div>
            <div className="price">
              <span className={styles['top-title']}>{t('change')}</span>
              <div>
                <span
                  className={`${styles['price-number']} ${styles.push_counter}`}
                >
                  <span className={styles['price-number']}>
                    <LiveDataValue
                      type="bigNum"
                      value={topInfo?.changeAmount ?? 0}
                      event={WebSocketEvents.stockClosePrice}
                      id={topInfo?.isin as string}
                      prop="tradesQuantity"
                      options={{
                        hasShadowOnChange: false,
                        directionTooltip: 'bottom',
                      }}
                    />
                  </span>
                  {/* <LiveDataValue 
                      value={topInfo?.closingPriceToday ?? 0}
                      type="upDownChange"
                      event={WebSocketEvents.stockClosePrice}
                      id={topInfo?.isin as string}
                      prop="closePrice"
                    /> */}
                </span>
                <span className={styles['price-percent']}>
                  {/* <LiveDataValue 
                            type="percent"
                      initValue={topInfo?.closingPriceTodayChangePercent ?? 0}
                      event={WebSocketEvents.stockClosePrice}
                      id={topInfo?.isin as string}
                      prop="closePriceChangePercent"
                    /> */}
                </span>
              </div>
            </div>
            <div>
              <span className={styles['top-title']}>
                {`${t('effectOnIndex')} ${t('bourse')}
          `}
              </span>
              <div>
                <span className={styles['bignum']}>
                  <RedGreenText value={topInfo?.bourseAffect!}>
                    {nullValueChecker(
                      topInfo?.bourseAffect!,
                      thousondSeparator
                    )}
                  </RedGreenText>
                </span>
              </div>
            </div>
            <div>
              <span className={styles['top-title']}>
                {`${t('effectOnIndex')} ${t('otc')}
          `}
              </span>
              <div>
                {' '}
                <span className={styles['bignum']}>
                  <RedGreenText value={topInfo?.faraBourseAffect!}>
                    {nullValueChecker(
                      topInfo?.faraBourseAffect!,
                      thousondSeparator
                    )}
                  </RedGreenText>
                </span>
              </div>
            </div>
          </div>
        </Col>
    </div>
  );
};

export default TopInfoSticky;
