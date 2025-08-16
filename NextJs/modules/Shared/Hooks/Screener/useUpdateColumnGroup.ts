import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import useApi from 'modules/Shared/Hooks/useApi';
import { TGroup } from 'modules/Shared/Models/Screener';
import { useContext, useRef } from 'react';

const useUpdateColumnGroup = (afterUpdate?: (g: TGroup) => void) => {
  const { auth } = useContext(SharedContext);
  const { watchListApiAddress } = useContext(ScreenerContext);
  const groupToUpdate = useRef<TGroup>();
  const [update, loading] = useApi<string | number>({
    onSuccess: () => {
      afterUpdate?.(groupToUpdate.current!);
    },
    isSso: true,
  });
  const handeUpdate = (columnGroup: TGroup) => {
    if (auth && watchListApiAddress) {
      groupToUpdate.current = columnGroup;
      update.put(watchListApiAddress, {
        id: columnGroup.id,
        defaultColumnGroupId: columnGroup.defaultColumnGroupId,
        title: columnGroup.title,
        entityIds: columnGroup.entityIds,
        columns: columnGroup.columns,
      });
    }
  };
  return { handeUpdate, loading };
};
export default useUpdateColumnGroup;
