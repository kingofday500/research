import addreses, { apiMaskAddresses } from 'config/api/addresses';
import { convertToQueryString } from 'helpers/utils/queryString';
import useApi from 'modules/Shared/Hooks/useApi';
import useManageQueryParams, {
  QueryParams,
} from 'modules/Shared/Hooks/useManageQueryParams';
import {
  TArchiveBaseInfo,
  TCategories,
  TPost,
} from 'modules/Shared/Models/Posts';
import { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TQueryState, TUseControlReturn } from '../models';

const useControlArchive = (initData: TArchiveBaseInfo): TUseControlReturn => {
  const { t } = useTranslation();
  const { query, queryState, addQueryParams } =
    useManageQueryParams<TQueryState>();
  const preloadCategoryData = initData.categories.find(
    (item) => item.id === Number(queryState.categoryId)
  )!;
  const statusShowStockFilter = useMemo(
    () =>
      initData.categories.map((item) => ({
        id: item.id,
        showStockFilters: item.showStockFilters,
      })),
    []
  );

  const [getPosts, loading, res] = useApi<TPost[]>();
  const currentCategory = initData.categories.find(
    (item) => item.id == Number(queryState.categoryId)
  );
  const firstLoadTime = useRef(true);

  const filterFields = useMemo(() => {
    return [
      {
        label: t('symbolOrCompany'),
        key: 'symbol',
        options: [{key:"all",value:t('all')}, ...initData.instruments],
      },
      {
        label: t('industry'),
        key: 'industry',
        options: [{key:"all",value:t('all')}, ...initData.industries],
      },
      {
        label: t('source'),
        key: 'source',
        options: [{key:"all",value:t('all')}, ...initData.sources],
      },
    ];
  }, []);

  const handleDataFilter = (
    params: QueryParams,
    removedPrev?: boolean | undefined
  ) => {
    addQueryParams(params, removedPrev);
    firstLoadTime.current = false;
  };
  useEffect(() => {
    if (firstLoadTime.current) return;
    const finallyQuery = { ...queryState };
    for (let key in finallyQuery) {
      if (finallyQuery[key] === 'all') {
        delete finallyQuery[key];
      }
    }
    getPosts.get(
      apiMaskAddresses.analysisPostsByFilters +
        convertToQueryString(finallyQuery)
    );
  }, [queryState]);

  // let cache = useRef<[[string, TPost[]]]>([
  //   [convertToQueryString(query), preloadSubCatData?.posts],
  // ]);
  // const handleCaching = (url: string): TPost[] | null | undefined => {
  //   if (
  //     cache.current.every((item) => {
  //       return item[0] !== url;
  //     })
  //   ) {
  //     cache.current = [[url, res], ...cache.current];
  //   }
  //   const cachedItem = cache.current.find(
  //     (item) => item[0] === convertToQueryString(query)
  //   );

  //   return cachedItem ? cachedItem[1] : null;
  // };

  // console.log(
  //   cache.current.every((item) => item[0] !== convertToQueryString(query))
  // );
  return {
    loading,
    handleDataFilter,
    filterFields,
    category: firstLoadTime.current
      ? preloadCategoryData
      : ({
          ...currentCategory,
          subCategories: currentCategory?.subCategories.map((item) => ({
            ...item,
            posts: res,
          })),
        } as TCategories),
    statusShowStockFilter,
    listCategories: initData.categories.map((item) => {
      return {
        id: item.id,
        name: item.name,
        firstSubCategoryId: item?.subCategories[0]?.id,
      };
    }),
    // addQueryParams: handlerAddQueryParams,
    query,
    queryState,
  };
};
export default useControlArchive;
