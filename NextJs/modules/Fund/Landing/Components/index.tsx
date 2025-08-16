// Module
import Context from 'modules/Fund/Landing/Context';
import { TFundLanding } from 'modules/Shared/Models/Fund';
import styles from 'public/styles/app/fund/landing/index.module.scss';
import AgaheFund from './AgaheFundsCarousel';
import Compare from './Compare';
import FundsOverview from './FundsOverview';
import InformationBanner from './InformationBanner';
import Introduction from './Introduction';
import IntroductionScreener from './IntroductionScreener';
import Strategy from './Strategy';

const Landing = ({ data }: { data: TFundLanding }) => {
  return (
    <Context.Provider value={data}>
      <div className={styles.fund_screener_landing}>
        <Introduction />
        <IntroductionScreener />
        <div className={styles.container_compare_strategy}>
          <Strategy />
        </div>
        <InformationBanner />
        <div className={styles.container_compare_agahe}>
          <Compare />
          <FundsOverview />
        </div>
        <div className={styles.container_agahe_fund}>
          <AgaheFund />
        </div>
        {/* <BestFunds /> */}
      </div>
    </Context.Provider>
  );
};
export default Landing;
