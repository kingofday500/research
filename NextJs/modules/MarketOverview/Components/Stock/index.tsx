import { mergeClass } from 'helpers/utils/string';
import ScreenerBanner from 'modules/MarketOverview/Components/Shared/ScreenerBanner';
import { ctxStocks } from 'modules/MarketOverview/Context';
import {
  MarketEnum,
  TOverViewStockResult,
} from 'modules/MarketOverview/models';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { Spinner } from 'react-kod';
import BestInMarketSection from './BestInMarketSection';
import CashFlowSection from './CashFlowSection';
import InstantMarketSection from './InstantMarketSection';
import ClientRenderingOverviewStock from 'modules/MarketOverview/Components/Stock/ClientRenderingOverviewStock';

const StockTab = ({
  data,
  loading,
}: {
  data: TOverViewStockResult;
  loading: boolean;
}) => {
  const listData = {
    return: data?.return,
    topTradesCapital: data?.topTradesCapital,
    topTradesQuantity: data?.topTradesQuantity,
    bourseIndexAffects: data?.bourseIndexAffects,
    faraBourseIndexAffects: data?.faraBourseIndexAffects,
  };
  const instrumentIsinList: string[] = Object.values(listData).flatMap(
    (arr: any) => {
      if (Array.isArray(arr)) {
        return arr.map((obj: any) => obj.instrumentIsin);
      }
    }
  );
  return loading ? (
    <div className={mergeClass('center', styles.wrapperLoading)}>
      <Spinner />
    </div>
  ) : (
    <ContextProvider isinList={instrumentIsinList}>
      <ctxStocks.Provider value={data}>
        <div id="stock-tab" className={styles.stockTab}>
          <InstantMarketSection />
          <CashFlowSection />
          <ScreenerBanner market={MarketEnum.stocks} />
          <BestInMarketSection />
          <ClientRenderingOverviewStock />
        </div>
      </ctxStocks.Provider>
    </ContextProvider>
  );
};

export default StockTab;
