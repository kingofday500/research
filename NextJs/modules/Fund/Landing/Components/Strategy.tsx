// Data
import { landingStatic } from '../landingStatic';
// Other
import { navigateToFundScreener } from 'config/routes';
// Components
import CustomImage from 'modules/Shared/Components/CustomImage';
import { Col, Row } from 'react-kod';
// Model
import Context from 'modules/Fund/Landing/Context';
import CustomLink from 'modules/Shared/Components/CustomLink';
import sharedContext from 'modules/Shared/Context';
import styles from 'public/styles/app/fund/landing/strategy.module.scss';
import { useContext } from 'react';
const StrategyComponent = () => {
  const ctx = useContext(Context);
  const dataStatic = landingStatic.strategy;
  return (
   <>
    <section id="strategy" className={`${styles.strategy} center column`}>
      <h3>{dataStatic.subTitle}</h3>
      <h4>{dataStatic.title}</h4>
      <div className={styles.strategies}>
        <Row className="center  w-100" gutter={[40, 20]}>
          {ctx?.strategies.map((item, index) => (
            <Col
              key={index}
              className="xs-12 lg-8"
              // className={`${index >= 2 && index <= 3 ? "sm-12 md-8" : "sm-12"
              //   } center`}
            >
              <CustomLink
                className="center column"
                href={navigateToFundScreener({
                  strategyId: item.id,
                  filters: item.preDefinedValues.map((x) => ({
                    id: x.columnId.toString(),
                    value: x.value,
                  })),
                })}
                target={'_self'}
              >
                <div
                  className={`${styles.shadow_card} ${styles.cursor_pointer}`}
                >
                  <CustomImage
                    src={item.imageUrl}
                    width={150}
                    height={150}
                    alt={item.title}
                  />
                  <h5>{item.title}</h5>
                </div>
              </CustomLink>
            </Col>
          ))}
        </Row>
      </div>
    </section>
   </>
  );
};

export default StrategyComponent;
