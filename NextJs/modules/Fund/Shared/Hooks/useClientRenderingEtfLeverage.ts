import { apiMaskAddresses } from 'config/api/addresses';
import { convertToRealId } from 'helpers/utils/queryString';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useEffect } from 'react';
import { TEtfLeverageBaseInfoAdditional } from '../Models';

const useClientRenderingEtfLeverage = (nationalCode: string | undefined) => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      // visibilityPercentage: 1,
      offset: '20px 0px 0px 0px',
    },
  });
  const [http, loading, res] = useApi<TEtfLeverageBaseInfoAdditional>({});
  useEffect(() => {
    if (isIntersecting && !res) {
      http.get(
        `${apiMaskAddresses.fundDetailsEtfLeverageBaseInfoAdditional}?nationalCode=${convertToRealId(nationalCode as string)}`
      );
    }
  }, [isIntersecting]);
  return {
    loading,
    refTargetElement: ref,
    data: res,
  };
};

export default useClientRenderingEtfLeverage;
