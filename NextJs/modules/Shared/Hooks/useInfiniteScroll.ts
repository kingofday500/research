import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import useApi from './useApi';

export type ResultType<T> = {
  isLoading: boolean;
  isLastPage: boolean;
  isError: boolean;
  notCase: boolean;
  items: T[];
  setRefElement: Dispatch<SetStateAction<HTMLElement | null>>;
  handleFetchNewPage: () => void;
};
export type Props<T> = {
  defaultData?: T[];
  apiAddress: string;
  pageSize?: number;
  useApiOptions?: {};
};

export type ResponseType<T> = {
  total: number;
  data: T[];
};

const useInfiniteScroll = <T>({
  apiAddress,
  defaultData,
  useApiOptions,
  pageSize = 30,
}: Props<T>): ResultType<T> => {
  const [items, setItems] = useState<T[]>(defaultData ?? []);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [refElement, setRefElement] = useState<HTMLElement | null>(null);
  const [isError, setIsError] = useState<boolean>(false);

  const [http, isLoading, res] = useApi<ResponseType<T>>({
    onFailed: () => {
      setIsError(true);
    },
    onSuccess: () => {
      setIsError(false);
    },
    ...useApiOptions,
  });

  const totalPage = Math.ceil(res?.total! / pageSize);
  let isLastPage = pageNumber >= totalPage;
  let notCase = items?.length === 0;

  const observerRef: IntersectionObserver | null =
    typeof window !== 'undefined'
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting && !isLastPage) {
              setPageNumber((prev) => prev + 1);
            }
          },
          { threshold: 1 }
        )
      : null;

  const handleFetch = useCallback(() => {
    http.get(`${apiAddress}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }, [pageNumber]);

  const ignoreInFirstStepWhenHaveDefaultData = !!defaultData && pageNumber >= 2;
  const ignoreInFirstStepWithoutDefaultData = !defaultData;

  useEffect(() => {
    if (ignoreInFirstStepWhenHaveDefaultData) {
      handleFetch();
    } else if (ignoreInFirstStepWithoutDefaultData) {
      handleFetch();
    }
  }, [pageNumber]);

  useEffect(() => {
    if (res?.data) {
      setItems((prev) => [...prev, ...res?.data]);
    }
  }, [res]);

  useEffect(() => {
    if (refElement) {
      observerRef?.observe(refElement);
    }

    return () => {
      if (refElement) {
        observerRef?.unobserve(refElement);
      }
    };
  }, [refElement]);

  return {
    isLoading,
    items,
    setRefElement,
    isLastPage,
    handleFetchNewPage: handleFetch,
    isError,
    notCase,
  };
};

export default useInfiniteScroll;
