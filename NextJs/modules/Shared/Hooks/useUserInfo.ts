import addreses from 'config/api/addresses';
import { navigateTo } from 'config/routes';
import storageKeys from 'config/storageKeys';
import { storeData } from 'helpers/utils/localStorage';
import { useRouter } from 'next/router';
import { Dispatch, SetStateAction, useEffect, useMemo, useRef } from 'react';
import { Auth, TLastReleaseNoteSeen, TUserInfoResponse } from '../Models/Auth';
import useApi from './useApi';
interface IUseUserInfo {
  auth: Auth | null;
  login: (data: Auth | null) => void;
  setLastReleaseNote: Dispatch<SetStateAction<TLastReleaseNoteSeen | null>>;
}
const useUserInfo = ({ auth, login, setLastReleaseNote }: IUseUserInfo) => {
  const router = useRouter();
  const isInLoginPage = useMemo(() => router.pathname === navigateTo.login, []);
  const [_, loading, data] = useApi<TUserInfoResponse>({
    autoGetUrl: addreses.authUserInfo,
    onSuccess: (res) => {
      storeData(storageKeys.auth, res);
      login(res);
      if (res?.lastReleaseNoteSeen) {
        setLastReleaseNote(res.lastReleaseNoteSeen);
      }
      if (isInLoginPage) {
        const url = new URL(window.location.href);
        const returnUrl = url.searchParams.get('returnUrl') ?? navigateTo.home;
        router.replace(returnUrl as string);
      }
    },
    onFailed: () => {
      if (isInLoginPage) {
        const url = new URL(window.location.href);
        const returnUrl = url.searchParams.get('returnUrl') ?? navigateTo.home;
        router.replace(returnUrl as string);
      }
    },
    isSso: true,
    customErrorHandler(err) {},
  });
  return {
    loading,
    data,
  };
};
export default useUserInfo;
