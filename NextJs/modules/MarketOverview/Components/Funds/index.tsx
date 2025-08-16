import { ctxFunds } from 'modules/MarketOverview/Context';
import { MarketEnum, TOverViewFunds } from 'modules/MarketOverview/models';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { Spinner } from 'react-kod';
import ScreenerBanner from '../Shared/ScreenerBanner';
import BestInMarketSection from './BestInMarketSection';
import CashFlowSection from './CashFlowSection';
import RealTransactions from './RealTransactions';

const FundsTab = ({
  data,
  loading,
}: {
  data: TOverViewFunds;
  loading: boolean;
}) => {
  const listData = {
    daramadSabetReturn: data?.return?.daramadSabet,
    kalayiReturn: data?.return?.kalayi,
    sahamiReturn: data?.return?.sahami,
    sayerReturn: data?.return?.sayer,
    daramadSabetTradesCapital: data?.tradesCapital?.daramadSabet,
    sahamiTradesCapital: data?.tradesCapital?.sahami,
    kalayiTradesCapital: data?.tradesCapital?.kalayi,
    sayerTradesCapital: data?.tradesCapital?.sayer,
  };
  const instrumentIsinList: string[] = Object.values(listData).flatMap(
    (arr: any) => {
      if (Array.isArray(arr)) {
        return arr.map((obj: any) => obj.instrumentIsin);
      }
    }
  );

  return loading ? (
    <div className="center">
      <Spinner />
    </div>
  ) : (
    <ContextProvider isinList={instrumentIsinList}>
      <ctxFunds.Provider value={data}>
        <div id="funds-tab" className={styles.fundsTab}>
          <CashFlowSection />
          <ScreenerBanner market={MarketEnum.funds} />
          <BestInMarketSection />
          <RealTransactions />
        </div>
      </ctxFunds.Provider>
    </ContextProvider>
  );
};

export default FundsTab;
