import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useEffect } from 'react';
import { TMutualLeverageBaseInfoAdditional } from '../Models';
import { convertToRealId } from 'helpers/utils/queryString';

const useClientRenderingMutualLeverage = (
  nationalCode: string | string[] | undefined
) => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      // visibilityPercentage: 1,
      offset: '20px 0px 0px 0px',
    },
  });
  const [http, loading, res] = useApi<TMutualLeverageBaseInfoAdditional>({});
  useEffect(() => {
    if (isIntersecting && !res) {
      http.get(
        `${apiMaskAddresses.fundDetailsMutualLeverageBaseInfoAdditional}?nationalCode=${convertToRealId(nationalCode as string)}`
      );
    }
  }, [isIntersecting]);
  return {
    loading,
    refTargetElement: ref,
    data: res,
  };
};

export default useClientRenderingMutualLeverage;
