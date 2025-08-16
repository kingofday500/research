import { useEffect, useState } from 'react';

interface INetworkStatus {
  isOffline: boolean;
  retryConnection: () => void;
}

const useNetworkStatus = (): INetworkStatus => {
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    const updateStatus = () => setIsOffline(!navigator.onLine);

    updateStatus();

    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);

    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  const retryConnection = () => {
    if (navigator.onLine) {
      setIsOffline(false);
    } else {
      setIsOffline(true);
    }
  };

  return { isOffline, retryConnection };
};

export default useNetworkStatus;
