import { apiMaskAddresses } from 'config/api/addresses';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import {
  TColumn,
  TPreDefinedValue,
  TStrategy,
} from 'modules/Shared/Models/Screener';
import { useContext, useEffect, useState } from 'react';
const useUserData = (columns: TColumn[]) => {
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
            const col = columns.find((c) => c.id === f.columnId);
            if (!col) return f;
            return {
              ...col,
              title: col.filterTitle,
              columnId: f.columnId,
              value: f.value,
            };
          }) ?? []) as TPreDefinedValue[],
        })) ?? []
      );
    },
  });
  useEffect(() => {
    if (!ctx?.auth) return;
    mutate.get(apiMaskAddresses.marketMapUser);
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
