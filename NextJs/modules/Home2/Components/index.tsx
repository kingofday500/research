import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import styles from 'public/styles/app/home2/index.module.scss';
import HomeContext from '../Context';
import { THomeResponse } from '../Models';
import AnalysisSection from './AnalysisSection';
import FundsInvestment from './FundsInvestment';
import GlobalPrices from './GlobalPrices';
import { Main } from './Main';
import BestFund from './Mobile/BestFund';
import LinksTo from './Mobile/LinksTo';
import { MostEffectOnIndex } from './MostEffectOnIndex';
import NewsSection from './NewsSection';
import Screener from './Screener';
import { StcokMarketView } from './StockMarketView';
import Strategy from './Strategies';
const activeHomeNews = isFeatureConfirmed(featuresEnum.news);
const activeHomeBulletin = isFeatureConfirmed(featuresEnum.analysis);

const Home = ({ data }: { data: THomeResponse }) => {
  return (
    <ContextProvider isinList={[]}>
      <HomeContext.Provider
        value={{
          bourseIndexToday: data.bourseIndexToday,
          strategies: data.strategies,
          cashFlow: data.cashFlow,
          individualSellValue: data.individualSellValue,
          individualBuyValue: data.individualBuyValue,
        }}
      >
        <PageWrapper className={styles.home}>
          <div className={styles.oneRowInMobile}>
            <Main />
            <MostEffectOnIndex data={data.topIndexAffects} />
            <StcokMarketView />
          </div>
          <LinksTo className={styles.linksTo} />
          <BestFund/>
          <GlobalPrices />
          <div className={styles.funds}>
            <FundsInvestment />
            <Strategy />
            <Screener />
          </div>
          {activeHomeNews && <NewsSection />}
          {activeHomeBulletin && <AnalysisSection />}
        </PageWrapper>
      </HomeContext.Provider>
    </ContextProvider>
  );
};
export default Home;
