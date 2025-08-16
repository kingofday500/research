// Data
import { landingStatic } from '../../landingStatic';
// Components
import { navigateTo } from 'config/routes';
import { ArrowLeft } from 'iconsax-react';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/fund/landing/introduction-screener.module.scss';
import { Button, Col, Row } from 'react-kod';
import ScreenerCard from './ScreenerCard';
const IntroductionScreener = () => {
  const data = landingStatic.introductionScreener;
  return (
    <section
      id="introduction-screener"
      className={styles.introduction_screener}
    >
      <Row>
        <Col>
          <Row className={styles.row_wrapper} gutter={10}>
            <Col className={styles.first_section}>
              <h3>{data.title}</h3>
              <CustomLink
                href={navigateTo.fundScreener}
                target={'_self'}
              >
                <Button
                  icon={<ArrowLeft width={18} height={18} color="white" />}
                >
                  {data.titleLinkScreener}
                </Button>
              </CustomLink>
            </Col>
            {data.items.map((item, index) => (
              <Col key={index} className={styles.screenerCardWrapper}>
                <ScreenerCard data={item} />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </section>
  );
};

export default IntroductionScreener;
