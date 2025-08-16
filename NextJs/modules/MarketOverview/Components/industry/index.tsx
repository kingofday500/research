import { mergeClass } from 'helpers/utils/string';
import { ctxIndustry } from 'modules/MarketOverview/Context';
import { TOverViewIndustry } from 'modules/MarketOverview/models';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { Spinner } from 'react-kod';
import BestInMarketSection from './BestInMarketSection';
import CashFlowSection from './CashFlowSection';
import ClientRenderingOverviewIndustry from './ClientRendringOverviewIndustry';
import PulseOfMarket from './PulseOfMarket';

const IndustryTab = ({
  data,
  loading,
}: {
  data: TOverViewIndustry;
  loading: boolean;
}) => {
  return loading ? (
    <div className={mergeClass('center', styles['wrapper-Loading'])}>
      <Spinner />
    </div>
  ) : (
    <ctxIndustry.Provider value={data}>
      <div id="industry_tab" className={styles.industryTab}>
        <PulseOfMarket />
        <CashFlowSection />
        <BestInMarketSection />
        <ClientRenderingOverviewIndustry />
      </div>
    </ctxIndustry.Provider>
  );
};

export default IndustryTab;
