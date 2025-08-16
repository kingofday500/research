import { navigateTo, navigateToPostDetails } from 'config/routes';
import { ArrowLeft, StatusUp } from 'iconsax-react';
import PostCard from 'modules/Shared/Components/Card/PostCard';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/home2/bulletin.module.scss';
import { useTranslation } from 'react-i18next';
import { Button, Col, Row } from 'react-kod';
import SliderHorizontal from '../../Shared/Components/SliderHorizontal';
import useAnalysisSection from '../Hooks/useAnalysis';

const AnalysisSection = () => {
  const { t } = useTranslation();
  const { ref, data, loading } = useAnalysisSection();

  const sliderItems = data?.map((item) => (
    <PostCard
      key={item.title}
      data={item}
      bg="hover"
      handelNavigate={() =>
        navigateToPostDetails({ baseUrl: navigateTo.analysis, id: item?.id })
      }
    />
  ));
  const breakPoint = {
    '(max-width: 650px)': {
      slides: {
        origin: 0,
        perView: 1.5,
        spacing: 24,
      },
    },
    '(min-width: 650px)': {
      slides: {
        origin: 0,
        perView: 2.1,
        spacing: 24,
      },
    },

    '(min-width:850px)': {
      slides: {
        origin: 0,
        perView: 3.5,
        spacing: 24,
      },
    },
    '(min-width: 1200px)': {
      slides: {
        origin: 0,
        perView: 2.4,
        spacing: 24,
      },
    },
    '(min-width: 1400px)': {
      slides: {
        origin: 0,
        perView: 3.5,
        spacing: 24,
      },
    },
    '(min-width: 1780px)': {
      slides: {
        origin: 0,
        perView: 3.2,
        spacing: 24,
      },
    },
  };

  return (
    <section ref={ref} className={`${styles.bulletin} only-desktop`}>
      <Row className={styles.row}>
        {data && !loading && (
          <Col className="xs-24 sm-24 xl-17">
            <SliderHorizontal
              list={sliderItems ?? []}
              perView={2.5}
              customBreakpoints={breakPoint}
            />
          </Col>
        )}

        <Col className={`${styles.labelContainer} xs-24 sm-24 xl-6`}>
          <StatusUp size="48" color="var(--blue)" variant="Bold" />
          <p className={styles.title}>{t('latestBulletinsJustifyStyle')}</p>
          <CustomLink href={navigateTo.analysis}>
            <Button
              size="large"
              icon={<ArrowLeft width={18} height={18} color="white" />}
            >
              {t('analysis')}
            </Button>
          </CustomLink>
        </Col>
      </Row>
    </section>
  );
};

export default AnalysisSection;
