import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import useApi from 'modules/Shared/Hooks/useApi';
import { useCallback, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from 'react-kod';

const useAddUserColumnGroups = (afterDelete: (id: string) => void) => {
  const { watchListApiAddress } = useContext(ScreenerContext);
  const toast = useToast();
  const { t } = useTranslation();
  const [http, loading] = useApi<string | number>({
    onSuccess: (_: any, { url }: { url: string }) => {
      let id = url.split('=')[1];
      afterDelete(id);
      toast.success({
        title: t('successfulOperation'),
      });
    },
    isSso: true,
  });
  const onDelete = useCallback((id: string) => {
    http.delete(`${watchListApiAddress}?id=${id}`);
  }, []);
  return { onDelete, loading };
};
export default useAddUserColumnGroups;
