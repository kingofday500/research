import addreses from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { TNewsHomeSection } from '../Models';
const useNewsSection = (
  setActiveTab: Dispatch<SetStateAction<string | undefined>>
) => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      offset: '20px 0px 0px 0px',
    },
  });
  const [call, loading, response] = useApi<TNewsHomeSection[]>({
    initLoading: true,
    onSuccess(data) {
      setActiveTab(data?.[0]?.categoryName);
    },
  });
  useEffect(() => {
    if (isIntersecting && !response) {
      call.get(addreses.landingNews);
    }
  }, [isIntersecting]);
  return {
    ref,
    loading,
    data: response,
  };
};
export default useNewsSection;
