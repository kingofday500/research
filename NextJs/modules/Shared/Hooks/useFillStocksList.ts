import { apiMaskAddresses } from 'config/api/addresses';
import { useContext } from 'react';
import Context from '../Context';
import { StockItem } from '../Models/Stock';
import useApi from './useApi';

const useFillStocksList = () => {
  const { stocks, setStocksList } = useContext(Context);
  const [getItems, loading, res] = useApi<StockItem[]>({
    onSuccess(res) {
      setStocksList({
        data: res,
        loading: false,
      });
      // funds.loading = false;
    },
  });
  const getStocks = () => {
    if (!stocks.data || stocks.data.length === 0) {
      setStocksList({
        data: [],
        loading: true,
      });
      getItems.get(apiMaskAddresses.stockSearch);
    }
  };
  return getStocks;
};
export default useFillStocksList;
