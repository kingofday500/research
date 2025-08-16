import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import useApi from 'modules/Shared/Hooks/useApi';

export type ResultType<T> = {
  isLoading: boolean;
  isLastPage: boolean;
  isError: boolean;
  notCase: boolean;
  items: T[];
  setItems: Dispatch<SetStateAction<T[]>>;
  setRefElement: Dispatch<SetStateAction<HTMLElement | null>>;
  handleFetchNewPage: () => void;
  pageNumber: number;
};

export type Props<T> = {
  initData?: T[];
  apiAddress: string;
  pageSize?: number;
  total?: number;
  useApiOptions?: {};
  queryParams?: string;
  children: (result: ResultType<T>) => JSX.Element;
};

export type ResponseType<T> = {
  total: number;
  data: T[];
};

const CustomInfiniteScroll = <T>({
  apiAddress,
  initData,
  useApiOptions,
  pageSize = 30,
  queryParams = '',
  total,
  children,
}: Props<T>) => {
  const [items, setItems] = useState<T[]>(initData ?? []);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [refElement, setRefElement] = useState<HTMLElement | null>(null);
  const [isError, setIsError] = useState<boolean>(false);

  const [http, isLoading, res] = useApi<ResponseType<T>>({
    onFailed: () => {
      setIsError(true);
    },
    onSuccess: (res) => {
      setIsError(false);
      if (res?.data) {
        setItems((prev) => [...prev, ...res?.data]);
      }
    },
    ...useApiOptions,
  });

  const FinalTotal = initData ? total : res?.total;
  const totalPage = Math.ceil(FinalTotal! / pageSize);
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
    http.get(
      `${apiAddress}?pageNumber=${pageNumber}&pageSize=${pageSize}${queryParams ? `&${queryParams}` : ''}`
    );
  }, [pageNumber, apiAddress, pageSize]);

  const ignoreInFirstStepWhenHaveDefaultData = !!initData && pageNumber >= 2;
  const ignoreInFirstStepWithoutDefaultData = !initData;

  useEffect(() => {
    if (ignoreInFirstStepWhenHaveDefaultData) {
      handleFetch();
    } else if (ignoreInFirstStepWithoutDefaultData) {
      handleFetch();
    }
  }, [pageNumber]);

  // useEffect(() => {

  // }, [res]);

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

  const result: ResultType<T> = {
    isLoading,
    items,
    setItems,
    setRefElement,
    isLastPage,
    handleFetchNewPage: handleFetch,
    isError,
    notCase,
    pageNumber,
  };

  return children(result);
};

export default CustomInfiniteScroll;
