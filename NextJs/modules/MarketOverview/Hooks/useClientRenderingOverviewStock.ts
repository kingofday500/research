import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useEffect } from 'react';
import {apiMaskAddresses} from 'config/api/addresses';
import { IOverViewStocksAdditional } from 'modules/MarketOverview/models';

const useClientRenderingOverviewStock = () => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      // visibilityPercentage: 1,
      offset: '20px 0px 0px 0px',
    },
  });
  const [http, loading, res] = useApi<IOverViewStocksAdditional>({});
  useEffect(() => {
    if (isIntersecting && !res) {
      http.get(`${apiMaskAddresses.marketInstrumentOverviewAdditional}`);
    }
  }, [isIntersecting]);
  return {
    loading,
    refTargetElement: ref,
    data: res,
  };
};

export default useClientRenderingOverviewStock;
