import { useRouter } from 'next/router';
import { ParsedUrlQuery } from 'querystring';
import { useState } from 'react';

export type QueryParams = {
  [key: string]: any;
};
export type TAddQueryParams<T extends QueryParams> = (params: QueryParams | T, removedPrev?: boolean) => void 
type TResult<T extends QueryParams> = {
  query: ParsedUrlQuery;
  queryState: T;
  addQueryParams: TAddQueryParams<T>;
  deleteQueryParams: (keys: string[]) => void;
};

const useManageQueryParams = <T extends QueryParams>(): TResult<T> => {
  const router = useRouter();
  const { pathname, query } = router;
  const parseQueryParams = (query: ParsedUrlQuery): T => {
    const result = Object.keys(query).reduce(
      (acc, key) => {
        const value = query[key];

        if (value === 'true') {
          acc[key] = true;
        } else if (value === 'false') {
          acc[key] = false;
        } else {
          acc[key] = value;
        }

        return acc;
      },
      {} as Record<string, any>
    );

    return result as T;
  };

  const [queryState, setQueryState] = useState<T>(parseQueryParams(query));

  const updateQueryParams = (params: QueryParams, removedPrev?: boolean) => {
    const visibilityPrevQuery = removedPrev ? {} : query;
    const newQuery = { ...visibilityPrevQuery, ...params };

    Object.keys(newQuery).forEach((key) => {
      if (newQuery[key] === undefined) {
        delete newQuery[key];
      }
    });
    router.replace(
      {
        pathname,
        query: newQuery,
      },
      undefined,
      { shallow: true }
    );
    setQueryState(newQuery as T);
  };

  const addQueryParams = (params: QueryParams, removedPrev?: boolean) => {
    updateQueryParams(params, removedPrev);
  };

  const deleteQueryParams = (keys: string[]) => {
    const params = keys.reduce<QueryParams>((acc, key) => {
      acc[key] = undefined;
      return acc;
    }, {});
    updateQueryParams(params);
  };

  return {
    query: router.query,
    queryState,
    addQueryParams,
    deleteQueryParams,
  };
};

export default useManageQueryParams;
