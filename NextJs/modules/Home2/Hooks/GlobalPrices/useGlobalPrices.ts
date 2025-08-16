import addreses from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useEffect } from 'react';
import { IGlobalPrices } from '../../Models';
export interface IGlobalPricesParams {
  type?: string;
  code?: string;
}
const useGlobalPrices = ({ type, code }: IGlobalPricesParams) => {
  const [call, loading, response] = useApi<IGlobalPrices>({
    initLoading: true,
  });
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      offset: '20px 0px 0px 0px',
    },
  });

  useEffect(() => {
    if (!response && type && code) {
      call.get(addreses.landingGlobalPrices);
    } else {
      if (isIntersecting && !response) {
        call.get(addreses.landingGlobalPrices);
      }
    }
  }, [isIntersecting, type, code]);
  return {
    ref,
    loading,
    data: response,
  };
};
export default useGlobalPrices;
