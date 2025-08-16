import { apiMaskAddresses } from 'config/api/addresses';
import { useContext } from 'react';
import Context from '../Context';
import { FundItem } from '../Models/Fund';
import useApi from './useApi';

const useFundsList = () => {
  const { funds, setFundsList } = useContext(Context);
  const [getItems, loading, res] = useApi<FundItem[]>({
    onSuccess(res) {
      setFundsList({
        data: res,
        loading: false,
      });
      // funds.loading = false;
    },
  });
  const getFunds = () => {
    if (!funds.data || funds.data.length === 0) {
      setFundsList({
        data: [],
        loading: true,
      });
      getItems.get(apiMaskAddresses.fundSearch);
    }
  };
  return getFunds;
};
export default useFundsList;
