import sharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import { useContext, useEffect, useState } from 'react';
import { IndexData } from '../Models/IndexAreaSplineCharts';
import { WebSocketEvents } from '../Models/WebSocket';

const useEqualWeightIndexLiveData = (initialData: IndexData | undefined) => {
  const router = useRouter();

  const { socket } = useContext(sharedContext);

  const [equalWeightIndex, setEqualWeightIndex] = useState<
    IndexData | undefined
  >(initialData);
  useEffect(() => {
    if (!socket) return;

    const handleEqualWeightIndex = (data: IndexData | undefined) => {
      setEqualWeightIndex(data);
    };
    socket.on(WebSocketEvents.equalWeightIndex, handleEqualWeightIndex);
    router.events.on('routeChangeStart', () => {
      if (!socket) return;
      socket.off(WebSocketEvents.equalWeightIndex, handleEqualWeightIndex);
    });
  }, [socket]);
  return equalWeightIndex;
};

export default useEqualWeightIndexLiveData;
