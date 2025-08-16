// Data
import { landingStatic } from '../../landingStatic';
// Other
import { navigateToFundCompare } from 'config/routes';
import styles from 'public/styles/app/fund/landing/compare-landing.module.scss';
// Hooks
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
// Component
import { ArrowLeft } from 'iconsax-react';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import CompareIcon from 'modules/Shared/Components/Icons/CompareIcon';
import { useRef, useState } from 'react';
import { Button, Col, Row } from 'react-kod';

const Compare = () => {
  const data = landingStatic.Compare;
  const wrapper = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      visibilityPercentage: 1,
      offset: '500px 0px 490px 0px',
    },
    defaultStatus: true,
  });
  return (
    <section ref={ref} className={styles.compare_landing}>
      <Row className="center" gutter={[40, 10]}>
        <Col className={`only-desktop ${styles.details} xs-24 lg-19 xxl-17`}>
          <div className={styles.content} ref={wrapper}>
            {data.items.map((item, index) => (
              <BoxFloating
                isChangePosition={isHovered}
                key={index}
                fixedAnimation={!isIntersecting}
                className={`${styles.floating_box} ${
                  item.isTransparent ? styles.transparent : ''
                } ${item.noSidePadding ? styles.no_side_padding : ''}`}
                duration={10 + index}
                top={isHovered ? item.hoveredTop : item.top}
                left={isHovered ? item.hoveredLeft : item.left}
                zIndex={item.zIndex ?? 0}
              >
                <div key={index} className={styles.item}>
                  {item.label ? (
                    <h5 style={{ fontSize: item.fontSize }}>{item.label}</h5>
                  ) : null}
                  {item.render()}
                </div>
              </BoxFloating>
            ))}
            <div
              className={`${styles.box_shadow} ${
                isHovered ? styles.hovered : ''
              }`}
            >
              <div className={styles.safe_card}>
                <CustomImage
                  src="/img/fund/landing/compareVector.png"
                  width={104}
                  height={100}
                  alt="safe"
                />
              </div>
            </div>
          </div>
        </Col>

        <Col className="xs-24 lg-5 xxl-7">
          <CompareIcon />
          <h3>{data.title}</h3>
          <CustomLink
            href={navigateToFundCompare('', ['14010078924', '14004856587'])}
            target={'_self'}
          >
            <Button
              icon={<ArrowLeft width={18} height={18} color="white" />}
              size="large"
              mobilSize="medium"
              className={styles.big_btn}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {data.titleBtnCompare}
            </Button>
          </CustomLink>
        </Col>
      </Row>
    </section>
  );
};

export default Compare;
