import addreses from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { TPost } from 'modules/Shared/Models/Posts';
import { useEffect } from 'react';
const useAnalysisSection = (
) => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      offset: '20px 0px 0px 0px',
    },
  });
  const [call, loading, response] = useApi<TPost[]>({
    initLoading: true,
  });
  useEffect(() => {
    if (isIntersecting && !response) {
      call.get(addreses.landingAnalysis);
    }
  }, [isIntersecting]);
  return {
    ref,
    loading,
    data: response,
  };
};
export default useAnalysisSection;
