import { navigateToTechnicalAnalysis } from 'config/routes';
import { toPersianDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import nullValueChecker from 'helpers/utils/nullValueChecker';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { TrendUp } from 'iconsax-react';
import { UserNoteType } from 'modules/MyNotes/Model';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CodalIcon from 'modules/Shared/Components/Icons/CodalIcon';
import TechnologyIcon from 'modules/Shared/Components/Icons/TechnologyIcon';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import More from 'modules/Shared/Components/More';
import OperationMenu from 'modules/Shared/Components/OperationMenu';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import UserNoteReview from 'modules/Shared/Components/UserNoteReview';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/top-info.module.scss';
import { Dispatch, SetStateAction, memo, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';

interface Props {
  innerRef: Dispatch<SetStateAction<Element | null>>;
}

const TopInfo = ({ innerRef }: Props) => {
  const { t } = useTranslation();
  const { topInfo } = useContext(IndustryDetailsContext) ?? {};
  const [openTopInfo, toggleTopInfo] = useState(false);
  const [userNote, setUserNote] = useState<UserNoteType>(null);
  const scrollToElement = useScrollToElement();

  const handleScroll = (e: any) => {
    e.preventDefault();

    scrollToElement({
      element: 'symbol-trading-info',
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
              <Row gutter={[20, 20]}>
                <Col>
                  <div className={styles.logo}>
                    <CustomImage
                      avatar
                      size="medium"
                      // avatarCharacter={topInfo?.symbol ?? ''}
                      src={topInfo?.icon ?? null}
                      width={38}
                      height={38}
                      alt={'manageAlt(topInfo?.symbol!)'}
                    />
                  </div>
                </Col>
                <Col>
                  <div className={mergeClass(styles.info, styles['name-info'])}>
                    <h1 className={styles.hx}>{topInfo?.name}</h1>

                    <UserNoteReview
                      userNote={userNote}
                      setUserNote={setUserNote}
                      id={topInfo?.isin as string}
                      title={topInfo?.name as string}
                    />
                  </div>
                  <div className={styles['bottom-name-info']}>
                    <span>{t('updateTime')}</span>
                    <span>|</span>

                    <span>
                      <span>
                        {toPersianDate(topInfo?.updateDateTime!, {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>{' '}
                      | <span>{toPersianDate(topInfo?.updateDateTime!)}</span>
                    </span>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          <Col className="lg-6 order-lg-1 md-6  sm-24  xs-24 ">
            <div className={styles['action']}>
              <OperationMenu
                userNote={userNote}
                setUserNote={setUserNote}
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
                    as: 'a',
                    href: navigateToTechnicalAnalysis(topInfo?.isin!),
                    label: t('technicalAnalysisTool'),
                  },
                ]}
                id={topInfo?.isin as string}
                title={`${topInfo?.name}`}
                entityType="industry"
              />
            </div>
          </Col>
          <Col className=" lg-11 order-lg-2 md-24 order-md-2 sm-24 order-sm-2 xs-24 order-xs-1">
            <div className={styles['right-prices']}>
              <div className={styles['price']}>
                <span className={styles['top-title']}>
                  {t('industryIndex')}
                </span>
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
              <div className={styles['price']}>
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
                  </span>
                </div>
              </div>
            </div>
          </Col>
          <Col
            className={mergeClass(
              styles['left-prices'],
              // styles.hide_filed_when_collapse,
              'lg-13 order-lg-2 md-24 order-md-2 sm-24 order-sm-2 xs-24 order-xs-2'
            )}
          >
            <ul className={mergeClass(styles['info'], styles['text-left'])}>
              <li>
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
              </li>
              <li>
                <span className={styles['top-title']}>
                  {`${t('effectOnIndex')} ${t('otc')}
          `}
                </span>
                <div>
                  <span className={styles['bignum']}>
                    <RedGreenText value={topInfo?.faraBourseAffect!}>
                      {nullValueChecker(
                        topInfo?.faraBourseAffect!,
                        thousondSeparator
                      )}
                    </RedGreenText>
                  </span>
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
      </Card>
    </div>
  );
};
export default memo(TopInfo);
