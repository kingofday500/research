import { apiMaskAddresses } from 'config/api/addresses';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import Screener from 'modules/Shared/Components/Screener';
import SymbolLiveDataContext from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useSocketRoom from 'modules/Shared/Hooks/useSocketRoom';
import { ScreenerTypeEnum } from 'modules/Shared/Models/Screener';
import { rooms } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/stock/screener/index.module.scss';
import { useTranslation } from 'react-i18next';
import useScreenerData from '../Hooks/useData';
import { StockScreenerBaseInfo } from '../Models';
const StockScreener = ({ data }: { data: StockScreenerBaseInfo }) => {
  const { t } = useTranslation();
  useSocketRoom(rooms.closeAndLastPrice);
  if (data.groups.length === 0) throw new Error('Empty response');
  const { loading, rows } = useScreenerData(
    apiMaskAddresses.stockScreenerData,
    data.columns
  );
  return (
    <PageWrapper className="page" id={styles['stock-screener']}>
      <SymbolLiveDataContext>
        <Screener
          type={ScreenerTypeEnum.stockScreener}
          title={t('stockScreener')}
          columns={data.columns}
          groups={data.groups.map((x) => ({
            ...x,
            defaultColumnGroupId: x.id,
          }))}
          loadingRows={loading}
          rows={rows}
          topFilters={data.typeFilter}
          rowKey="InstrumentIsin"
          userStrategiesApiAddress={apiMaskAddresses.stockUserStrategies}
          watchListApiAddress={apiMaskAddresses.stockUserWatchList}
          userDataApiAddress={apiMaskAddresses.stockUser}
          strategies={data.strategies}
          categories={data.categories}
          iconAltPrefix={t('stock')}
          ignoreSecondTextInSearch={false}
          isBot={data.isBot}
        />
      </SymbolLiveDataContext>
    </PageWrapper>
  );
};
export default StockScreener;
