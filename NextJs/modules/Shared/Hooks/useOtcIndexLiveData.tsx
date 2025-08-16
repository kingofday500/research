import sharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import { useContext, useEffect, useState } from 'react';
import { IndexData } from '../Models/IndexAreaSplineCharts';
import { WebSocketEvents } from '../Models/WebSocket';

const useOtcIndexLiveData = (initialData: IndexData | undefined) => {
  const router = useRouter();

  const { socket } = useContext(sharedContext);

  const [otcData, setOtcData] = useState<IndexData | undefined>(initialData);
  useEffect(() => {
    if (!socket) return;

    const handelOtcIndex = (data: IndexData) => {
      setOtcData(data);
    };
    socket.on(WebSocketEvents.otcIndex, handelOtcIndex);
    router.events.on('routeChangeStart', () => {
      if (!socket) return;
      socket.off(WebSocketEvents.otcIndex, handelOtcIndex);
    });
  }, [socket]);
  return otcData;
};

export default useOtcIndexLiveData;
