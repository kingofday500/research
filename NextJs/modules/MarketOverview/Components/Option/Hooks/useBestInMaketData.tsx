import { apiMaskAddresses } from 'config/api/addresses';
import { IMarketOptionsOverviewAdditional } from 'modules/MarketOverview/models';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useEffect } from 'react';

const useBestInMaketData = () => {


  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      visibilityPercentage: 1,
      offset: '20px 0px 0px 0px',
    },
  });
  // const renameOptionNameToSymbol = (obj: any): any => {
  //   if (Array.isArray(obj)) {
  //     return obj.map(renameOptionNameToSymbol);
  //   } else if (obj && typeof obj === 'object') {
  //     const newObj: any = {};
  //     for (const key in obj) {
  //       if (key === 'optionName') {
  //         newObj['symbol'] = obj[key];
  //       } else {
  //         newObj[key] = renameOptionNameToSymbol(obj[key]);
  //       }
  //     }
  //     return newObj;
  //   }
  //   return obj;
  // };
  const [http, loading, res] = useApi<
    IMarketOptionsOverviewAdditional
  >();
  useEffect(() => {
    if (!res) {
      http.get(`${apiMaskAddresses.marketInstrumentOptionsOverviewAdditional}`);
    }
  }, []);
  return {
    loading,
    refTargetElement: ref,
    data: res,
  };
};

export default useBestInMaketData;
