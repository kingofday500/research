import sharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import { useContext, useEffect, useState } from 'react';
import { IndexData } from '../Models/IndexAreaSplineCharts';
import { WebSocketEvents } from '../Models/WebSocket';

const useBourseIndexLiveData = (initialData: IndexData | undefined) => {
  const router = useRouter();

  const { socket } = useContext(sharedContext);

  const [bourseData, setBourseData] = useState<IndexData | undefined>(
    initialData
  );
  useEffect(() => {
    if (!socket) return;
    const handleBourseIndex = (data: IndexData) => {
      setBourseData(data);
    };

    socket.on(WebSocketEvents.bourseIndex, handleBourseIndex);
    router.events.on('routeChangeStart', () => {
      if (!socket) return;
      socket.off(WebSocketEvents.bourseIndex, handleBourseIndex);
    });
  }, [socket]);
  return bourseData;
};

export default useBourseIndexLiveData;
