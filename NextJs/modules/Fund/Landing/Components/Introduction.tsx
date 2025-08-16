// Data
import { landingStatic } from '../landingStatic';
// other
import { navigateTo } from 'config/routes';
// Components
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import DoubleChevronDownIcon from 'modules/Shared/Components/Icons/DoubleChevronDownIcon';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/fund/landing/introduction-landing.module.scss';
import { Col, Row } from 'react-kod';
const SearchBox = dynamic(() => import('./SearchBox'));

const Introduction = () => {
  const data = landingStatic.introduction;

  return (
    <section id="introduction-landing" className={styles.introduction_landing}>
      <Row gutter={[0, 30]} className={styles.row_wrapper}>
        <Col className={`sm-24 md-12 ${styles.details}`}>
          <div className={styles.title}>
            <h1>{data.title}</h1>
            <h2>{data.subTitle}</h2>
          </div>
          <div className={styles.search}>
            <SearchBox />
            <CustomLink href={navigateTo.fundScreenerBeginner}>
              {data.titleLinkBeginner}
            </CustomLink>
          </div>
        </Col>
        <Col className={`sm-24 md-12 ${styles.main_img}`}>
          <CustomImage
            src={data.imgSrc}
            width={360}
            height={350}
            alt={data.title}
          />
        </Col>
      </Row>
      <a href="#introduction-screener" className={styles.container_chevron}>
        <DoubleChevronDownIcon />
      </a>
    </section>
  );
};

export default Introduction;
