import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { useContext, useEffect, useState } from 'react';
import SymbolLiveDataContext from '../Context/SymbolLiveDataContext';
import { LiveDataProp } from '../Models';
interface useSymbolLiveDataProp<T> {
  event?: WebSocketEvents;
  id?: string;
  prop?: LiveDataProp;
  initValue?: number | null;
}
const useSymbolLiveData = <T = null>({
  event,
  id,
  prop,
  initValue,
}: useSymbolLiveDataProp<T>) => {
  const [value, updater] = useState<any>(initValue);
  const ctx = useContext(SymbolLiveDataContext);
  useEffect(() => {
    if (!id || !event || !prop) return;
    updater(initValue);
    ctx.sub({
      event,
      id,
      prop,
      updater,
    });
    return () => {
      ctx.unsub({
        event,
        id,
        prop,
      });
    };
  }, [id]);
  return value;
};
export default useSymbolLiveData;
