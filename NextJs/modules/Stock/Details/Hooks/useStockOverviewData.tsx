import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import { TOverView } from 'modules/Shared/Models';

const useStockOverviewData = (instrumentIsin:string) => {
  
    const [_, loading, res] = useApi<TOverView | null>({
      autoGetUrl:`${apiMaskAddresses.stockOverviewData}?isin=${instrumentIsin}`
    });
  // useEffect(() => {
  //     call.get(`${apiMaskAddresses.stockOverviewData}?isin=${instrumentIsin}`);
  // }, [instrumentIsin]);
  return {
    loading,
    data: res
  };
};

export default useStockOverviewData;
