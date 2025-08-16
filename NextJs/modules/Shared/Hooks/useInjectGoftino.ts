import { apiMaskAddresses } from 'config/api/addresses';
import storageKeys from 'config/storageKeys';
import { getData, storeData } from 'helpers/utils/localStorage';
import { useEffect, useRef, useState } from 'react';
import { Auth } from '../Models/Auth';
import useApi from './useApi';

const useInjectGoftino = (auth: Auth | null) => {
  const hasInitialized = useRef(false)
  const [goftinoIsReady, setGoftinoIsReady] = useState(false)
  const setHistoryChat = (chatTokenId?: string | null) => {
    typeof window.Goftino !== 'undefined' &&
      window.Goftino.setUserId(
        chatTokenId
        //   (callback: { status: 'success' | 'error' }) => {
        //     if (callback.status === 'success') {
        //     }
        //     if (callback.status === 'error') {
        //       console.log('Error in goftino');
        //     }
        //   }
      );
  };
  const [http] = useApi<string>({
    isSso: true,
    cachingLifeTimeInSeconds: 0,
    onSuccess(res, data) {
      const chatTokenId = (data.url as string ?? "").split("=")[1];
      storeData(storageKeys.chatUserId, chatTokenId);
      setHistoryChat(res);
    },
  });
  const openChat = async () => {
    const goftino = (window as any).Goftino;
    goftino?.open();

    if (!auth || !goftino?.getUserId) return;

    const userId = goftino.getUserId();

    if (getData(storageKeys.chatUserId) == userId) return;
    try {
      http.get(`${apiMaskAddresses.chatRegister}?userId=${userId}`);
    } catch (error: any) {
      if (error) console.error('registration failed!', { error });
    }

  };

  const handleReady = () => {
    if (hasInitialized.current) return;

    const goftino = (window as any).Goftino;
    if (goftino?.setWidget) {
      goftino.setWidget({ hasIcon: false });
      hasInitialized.current = true;
      setGoftinoIsReady(true)
    }
  };
  useEffect(() => {

    window.addEventListener('goftino_ready', handleReady);
    return () => {
      window.removeEventListener('goftino_ready', handleReady);
    };
  }, []);
  return { openChat, goftinoIsReady: goftinoIsReady }
};

export default useInjectGoftino;
