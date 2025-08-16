import addreses from 'config/api/addresses';
import { convertToQueryString } from 'helpers/utils/queryString';
import useApi from 'modules/Shared/Hooks/useApi';
import { useRouter } from 'next/router';
import { useContext, useEffect } from 'react';
import CtxOptionDetails from '../CtxOptionDetails';
import { IBshTableData } from '../Models';

const useBlackScholesTableData = () => {
  const { instrumentIsin,bshBaseData } = useContext(CtxOptionDetails) ?? {};

  const router = useRouter();
  const [getBlackScholes, loading, res] = useApi<IBshTableData>({});
  useEffect(() => {
    if (router.isReady && instrumentIsin) {
      getBlackScholes.get(
        `${addreses.optionDetailsBlackScholes}?isin=${instrumentIsin}&rateOfReturn=${bshBaseData?.rateOfReturn}&underlyingAssetPrice=${bshBaseData?.lastPrice}&volatility=${bshBaseData?.volatility}`
      );
    }
  }, []);
  const fetchData = (params: {
    underlyingAssetPrice: number;
    rateOfReturn: number;
    volatility: number;
  }) => {
    if (router.isReady && instrumentIsin) {
      const { underlyingAssetPrice, rateOfReturn, volatility } = params;
        const queryParams = convertToQueryString({
          isin:instrumentIsin,
          rateOfReturn: rateOfReturn,
          underlyingAssetPrice: underlyingAssetPrice,
          volatility:volatility
        });
      getBlackScholes.get(
        `${addreses.optionDetailsBlackScholes}?isin=${instrumentIsin}${queryParams}`
      );
    }
  };

  return { loading, data: res, fetchData };
};

export default useBlackScholesTableData;
