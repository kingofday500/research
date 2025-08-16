import { apiMaskAddresses } from 'config/api/addresses';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import { TFilterValue, TStrategy } from 'modules/Shared/Models/Screener2';
import { TFilterInfo } from 'modules/Shared/Models/Screener2';
import { useContext, useEffect, useState } from 'react';
const useUserData = (filtersInfo: TFilterInfo[]) => {
  const [selectedStrategy, selectUserStrategy] = useState<TStrategy | null>(
    null
  );
  const ctx = useContext(sharedContext);
  const [isSaveFiltersOpen, toggleSaveFiltersModal] = useState(false);
  const [mutate, loadingUserData, userStrategies, setUserStrategies] = useApi<
    TStrategy[],
    TStrategy[]
  >({
    initLoading: !!ctx.auth,
    isSso: true,
    mapper: (res) => {
      if (!res) return [];
      return (
        res.map((x) => ({
          ...x,
          preDefinedValues: (x.preDefinedValues?.map((f) => {
            const filter = filtersInfo.find((c) => c.id === f.filterInfoId);
            if (!filter) return f;
            return {
              ...filter,
              filterInfoId: filter.id,
              value: f.value,
            };
          }) ?? []) as TFilterValue[],
        })) ?? []
      );
    },
  });
  useEffect(() => {
    if (!ctx?.auth) return;
    mutate.get(apiMaskAddresses.optionMarketMapUser);
  }, [ctx?.auth]);
  return {
    loadingUserData: loadingUserData,
    userStrategies: userStrategies ?? [],
    selectedStrategy,
    isSaveFiltersOpen,
    selectUserStrategy,
    toggleSaveFiltersModal,
    setUserStrategies,
  };
};
export default useUserData;
