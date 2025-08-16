import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { useEffect, useState } from 'react';
import io, { Socket } from 'socket.io-client';
const useSocket = () => {
  const [socketIns, setSocket] = useState<Socket | null>(null);
  const socketInitializer = async () => {
    const socket = io({
      transports: ['websocket'],
      reconnectionAttempts: 3,
      reconnectionDelay: 1000,
    });

    socket.on('connect', () => {
      console.log('client connected to web socket');
      setSocket(socket);
    });
    socket.on('disconnect', () => {
      console.log('Web socket client disconnected');
    });
    socket.on('connect_error', (err) => {
      console.log('Web socket client connect error', err.message);
    });
  };
  useEffect(() => {
    if (isFeatureConfirmed(featuresEnum.socket)) socketInitializer();
  }, []);
  return socketIns;
};
export default useSocket;
