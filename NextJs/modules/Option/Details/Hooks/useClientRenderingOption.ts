import addresses from 'config/api/addresses';
import { convertToRealId } from 'helpers/utils/queryString';
import { IOptionAdditonalData } from 'modules/Option/Details/Models';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useEffect } from 'react';

const useClientRenderingOption = (instrumentIsin: string) => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      // visibilityPercentage: 1,
      offset: '10px 0px 0px 0px',
    },
  });
  const [http, loading, res] = useApi<IOptionAdditonalData>({});
  useEffect(() => {
    if (isIntersecting && !res) {
      http.get(
        `${addresses.optionDetailsAdditionalData}?isin=${convertToRealId(instrumentIsin)}`
      );
    }
  }, [isIntersecting]);
  return {
    loading,
    refTargetElement: ref,
    data: res,
  };
};

export default useClientRenderingOption;
