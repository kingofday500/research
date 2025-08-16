import { ScreenerContext } from 'modules/Shared/Context/Screener';
import useApi from 'modules/Shared/Hooks/useApi';
import { TGroup } from 'modules/Shared/Models/Screener';
import { useContext } from 'react';

const useAddUserColumnGroups = (afterAdding: (g: TGroup) => void) => {
  const { watchListApiAddress, columns } = useContext(ScreenerContext);
  const onSuccess = (res: string | number | null, data: any) => {
    const g: TGroup = {
      columns: data.columns,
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
  const defaultColmuns = columns.filter((x) => x.isFixed).map((c) => c.id);
  const onSave = (title: string) => {
    if (watchListApiAddress)
      add.post(watchListApiAddress, {
        columns: defaultColmuns,
        entityIds: [],
        title,
      });
  };
  return { onSave, loading };
};
export default useAddUserColumnGroups;
