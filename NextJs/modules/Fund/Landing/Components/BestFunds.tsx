import { useTranslation } from 'react-i18next';
// Data
import { landingStatic } from '../landingStatic';
// Others
import { navigateTo } from 'config/routes';
// Components
import { ArrowLeft } from 'iconsax-react';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/fund/landing/best-funds.module.scss';
import { Button, Col, Row } from 'react-kod';
const BestFunds = () => {
  const data = landingStatic.bestFunds;
  const { t } = useTranslation();
  return (
    <section id="bestFund-landing" className={styles.bestFund_landing}>
      <Row gutter={[0, 20]}>
        {data.map((item, index) => (
          <Col
            key={index}
            className={`xs-24 md-12 center ${styles.wrapper_item}`}
          >
            <CustomImage
              src={item.imgSrc}
              width={220}
              height={220}
              alt={item.label}
            />
            <div className={styles.details}>
              <h6>{item.label}</h6>
              <CustomLink
                href={
                  item.enumHref === 0
                    ? navigateTo.bestGold
                    : navigateTo.bestFixedIncome
                }
                target={'_self'}
              >
                <Button
                  icon={<ArrowLeft width={18} height={18} color="white" />}
                >
                  {t('moreInfo')}
                </Button>
              </CustomLink>
            </div>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default BestFunds;
