import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import useApi from 'modules/Shared/Hooks/useApi';
import { TGroup } from 'modules/Shared/Models/Screener2';
import { useContext } from 'react';

const useAddWatchList = (afterAdding: (g: TGroup) => void) => {
  const { watchListApiAddress, columnsInfo } = useContext(ScreenerContext);
  const onSuccess = (res: string | number | null, data: any) => {
    const g: TGroup = {
      columnInfoIds: data.columnInfoIds,
      title: data.title,
      entityIds: [],
      type: 'user',
      id: res ?? 0,
    };
    afterAdding(g);
  };
  const [add, loading, res] = useApi<string | number>({
    onSuccess,
    isSso: true,
  });
  const defaultColmuns = columnsInfo.filter((x) => x.isDefault).map((c) => c.id);
  const onSave = (title: string) => {
    if (watchListApiAddress)
      add.post(watchListApiAddress, {
        columnInfoIds: defaultColmuns,
        entityIds: [],
        title,
      });
  };
  return { onSave, loading };
};
export default useAddWatchList;
