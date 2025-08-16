import { navigateToMarketOverview } from 'config/routes';
import { ArrowLeft } from 'iconsax-react';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/fund/landing/funds-overview.module.scss';
import { Button, Col, Row } from 'react-kod';
import { landingStatic } from '../../landingStatic';
import BestReturns from './BestReturns';
import ChartIcon from './ChartIcon';
import NetRealBuy from './NetRealBuy';
import ShapeLinearGradientFund from './ShapeLinearGradientFund';

const FundsOverview = () => {
  const data = landingStatic.Overview;
  return (
    <section className={styles.funds_overview}>
      <Row gutter={[40, 40]}>
        <Col className="xs-24 sm-24 xl-7">
          <ChartIcon />
          <h3>{data.title}</h3>
          <CustomLink
            href={navigateToMarketOverview({ marketTab: 'funds' })}
            target={'_self'}
          >
            <Button
              icon={<ArrowLeft width={18} height={18} color="white" />}
              size="large"
              mobilSize="medium"
              className={styles.big_btn}
            >
              {data.titleBtnOverview}
            </Button>
          </CustomLink>
        </Col>

        <Col className="xs-24 sm-24 xl-17">
          <div className={styles.cards_container}>
            <NetRealBuy />
            <BestReturns />
            <div className={styles.bg_container}>
              <ShapeLinearGradientFund />
            </div>
          </div>
        </Col>
      </Row>
    </section>
  );
};

export default FundsOverview;
