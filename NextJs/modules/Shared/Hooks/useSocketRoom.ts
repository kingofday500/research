import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import sharedContext from 'modules/Shared/Context';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { useContext, useEffect, useState } from 'react';

const useSocketRoom = (roomName: string) => {
  const { socket } = useContext(sharedContext);
  const [connected, setStatus] = useState(false);
  //const router = useRouter();
  useEffect(() => {
    if (!socket || !isFeatureConfirmed(featuresEnum.socket)) return;
    socket.emit(WebSocketEvents.joinRoom, roomName);
    setStatus(true);
    return () => {
      if (!socket) return;
      socket.emit(WebSocketEvents.leaveRoom, roomName);
    };
  }, [socket, roomName]);
  return connected;
};
export default useSocketRoom;
