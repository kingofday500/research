import { thousondSeparator } from 'helpers/utils/string';
import context from 'modules/Fund/MutualLeverage/Context';
import CustomImage from 'modules/Shared/Components/CustomImage';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import LinkButton from 'modules/Shared/Components/LinkButton';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useRemoveShadowInHeader from 'modules/Shared/Hooks/useRemoveShadowInHeader';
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
  const { topInfo } = useContext(context) ?? {};
  const { t } = useTranslation();

  const manageClass = ` ${styles['top-info-sticky']} ${
    isIntersecting
      ? styles['top-info-sticky-hide']
        : styles['top-info-sticky-show']
  }`;
  useRemoveShadowInHeader(isIntersecting);
  const manageAlt = useManegeAltImage('fund');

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
        <Col className="name xs-12">
          <Row gutter={[10, 10]} className="center">
            <Col className="xs-4">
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
            <Col>
              <span className="hx label">
                <ManageNameFund fundData={topInfo} lineClamp={4} />
              </span>
            </Col>
          </Row>
        </Col>
        <Col className="action action-mobile xs-6">
          <div className="price center">
            <span className="top-title">{t('issuedPrcie')}</span>
            <div>
              <span className="price-number">
                {thousondSeparator(topInfo?.purchaseNavPerShare!)}
              </span>
              {/* <span className="price-percent">
                  <RedGreenText value={topInfo?.purchaseNavPerSharePercent!}>
                    {topInfo?.purchaseNavPerSharePercent
                      ? `${thousondSeparator(
                          topInfo?.purchaseNavPerSharePercent
                        )}%`
                      : null}
                  </RedGreenText>
                </span> */}
            </div>
          </div>
          {/* <LinkButton
            variant="secondary"
            className={styles['trade-btn']}
            disabled={!topInfo?.buyUrl}
            href={topInfo?.buyUrl ?? '#'}
            target="_blank"
          >
            <div className="btn-container">
              <span className="text">
                <RepeatIcon size={12} color="var(--blue)" />
                {t('buySell')}
              </span>
            </div>
          </LinkButton> */}
        </Col>
      </Row>
        <Col className="lg-6 order-lg-2 md-6 order-md-2 sm-6 xs-24 order-xs-1 only-desktop">
          <Row className="right-prices" gutter={[20, 20]}>
            <Col className="lg-24 md-24 sm-24 xs-24">
              <div className="price center">
                <span className="top-title">{t('issuedPrcie')}</span>
                <div>
                  <span className="price-number">
                    {thousondSeparator(topInfo?.purchaseNavPerShare!)}
                  </span>
                  {/* <span className="price-percent">
                  <RedGreenText value={topInfo?.purchaseNavPerSharePercent!}>
                    {topInfo?.purchaseNavPerSharePercent
                      ? `${thousondSeparator(
                          topInfo?.purchaseNavPerSharePercent
                        )}%`
                      : null}
                  </RedGreenText>
                </span> */}
                </div>
              </div>
            </Col>
          </Row>
        </Col>
      <div className="action action-desktop">
        <LinkButton
          variant="secondary"
          className={styles['trade-btn']}
          href={topInfo?.buyUrl ?? '#'}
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
