import { default as addreses } from 'config/api/addresses';
import 'config/i18n';
import { clearStorage } from 'helpers/utils/localStorage';
//import { CheckAuth } from 'modules/Shared/Components/CheckAuth';
import ErrorBoundry from 'modules/Shared/Components/ErrorBoundry';
import InstallPWA from 'modules/Shared/Components/InstallPWA';
import MainHead from 'modules/Shared/Components/MainHead';
import NoNetworkConnectionModal from 'modules/Shared/Components/NoNetworkConnectionModal';
import PublicLayout from 'modules/Shared/Components/PublicLayout';
import GoftinoBtn from 'modules/Shared/Components/PublicLayout/GoftinoBtn';
import Context from 'modules/Shared/Context';
import useCache from 'modules/Shared/Hooks/useCache';
import useHighstock from 'modules/Shared/Hooks/useHighstock';
import useInjectGoftino from 'modules/Shared/Hooks/useInjectGoftino';
import useNetworkStatus from 'modules/Shared/Hooks/useNetworkStatus';
import useNprogress from 'modules/Shared/Hooks/useRouter';
import useServiceWorker from 'modules/Shared/Hooks/useServiceWorker';
import useSocket from 'modules/Shared/Hooks/useSocket';
import useTheme from 'modules/Shared/Hooks/useTheme';
import useUserInfo from 'modules/Shared/Hooks/useUserInfo';
import {
  Auth,
  AuthModal,
  TLastReleaseNoteSeen,
} from 'modules/Shared/Models/Auth';
import { FundItem } from 'modules/Shared/Models/Fund';
import { IndustryItem } from 'modules/Shared/Models/Industry';
import { StockItem } from 'modules/Shared/Models/Stock';
import { OptionItem } from 'modules/Shared/Models/option';
import type { NextPage } from 'next';
import { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import localFont from 'next/font/local';
import 'public/styles/app/global.scss';
import 'public/styles/nprogress.css';
import { ReactNode, useCallback, useEffect, useState } from 'react';
import 'react-anpicker/dist/styles.css';
import { ToastProvider } from 'react-kod';
import 'react-kod/dist/styles.css';
const NotAuthenticatedModal = dynamic(
  () => import('modules/Shared/Components/NotAuthenticatedModal')
);

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: () => ReactNode;
};
type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
  internalUser?: boolean;
};

const customFont = localFont({
  src: [
    {
      path: '../public/fonts/IRANSansX-RegularD4.woff2',
      style: 'normal',
      weight: '400',
    },
    {
      path: '../public/fonts/IRANSansX-MediumD4.woff2',
      style: 'normal',
      weight: '500',
    },
    {
      path: '../public/fonts/IRANSansX-DemiBoldD4.woff2',
      style: 'normal',
      weight: '600',
    },
    {
      path: '../public/fonts/IRANSansX-BoldD4.woff2',
      style: 'normal',
      weight: '700',
    },
    {
      path: '../public/fonts/IRANSansX-ExtraBoldD4.woff2',
      style: 'normal',
      weight: '800',
    },
    {
      path: '../public/fonts/IRANSansX-BlackD4.woff2',
      style: 'normal',
      weight: '900',
    },
    {
      path: '../public/fonts/IRANSansX-ExtraBlackD4.woff2',
      style: 'normal',
      weight: '950',
    },
  ],
});
const MyApp = ({ Component, pageProps }: AppPropsWithLayout) => {
  const getLayout =
    Component.getLayout ??
    ((page: ReactNode) => <PublicLayout>{page}</PublicLayout>);
  const [auth, setAuth] = useState<Auth | null>(null);
  const [isSearchModalOpen, toggleSearchModal] = useState<boolean>(false);
  const [authModalInfo, setAuthModalInfo] = useState<AuthModal>({
    isOpen: false,
  });
  const [lastReleaseNote, setLastReleaseNote] =
    useState<TLastReleaseNoteSeen | null>(null);
  const [funds, setFundsList] = useState<{
    data: FundItem[] | null;
    loading: boolean;
  }>({
    data: [],
    loading: true,
  });
  const [stocks, setStocksList] = useState<{
    data: StockItem[] | null;
    loading: boolean;
  }>({
    data: [],
    loading: true,
  });
  const [industry, setIndustryList] = useState<{
    data: IndustryItem[] | null;
    loading: boolean;
  }>({
    data: [],
    loading: true,
  });
  const [option, setOptionList] = useState<{
    data: OptionItem[] | null;
    loading: boolean;
  }>({
    data: [],
    loading: true,
  });

  const socket = useSocket();
  const login = useCallback((data: Auth | null) => {
    setAuth(data);
  }, []);
  const logout = async () => {
    setAuth(null);
    const baseUrl = new URL(window.location.href).origin;
    clearStorage();
    window.open(`${baseUrl}/api${addreses.logout}`, '_self');
  };
  const { clear } = useCache();
  const confiChgart = useHighstock();
  const { loading: authenticating } = useUserInfo({
    auth,
    login,
    setLastReleaseNote,
  });
  useNprogress();
  useServiceWorker();
  const { openChat, goftinoIsReady } = useInjectGoftino(auth);
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    clear();
    confiChgart();
  }, []);
  const { isOffline, retryConnection } = useNetworkStatus();

  return (
    <>
      {isOffline && (
        <NoNetworkConnectionModal
          isOffline={isOffline}
          onRetry={retryConnection}
        />
      )}

      <style jsx global>{`
        body {
          font-family: ${customFont.style.fontFamily};
        }
      `}</style>
      <InstallPWA />
      <MainHead auth={auth} authenticating={authenticating} />
      <Context.Provider
        value={{
          login,
          logout,
          font: customFont.style.fontFamily,
          auth,
          authenticating,
          theme,
          setTheme,
          socket,
          funds,
          setFundsList,
          stocks,
          setStocksList,
          industry,
          setIndustryList,
          option,
          setOptionList,
          authModalInfo,
          setAuthModalInfo,
          lastReleaseNote,
          setLastReleaseNote,
          isSearchModalOpen,
          toggleSearchModal,
          openChat,
          goftinoIsReady,
        }}
      >
        <ErrorBoundry fallback={() => window?.location.reload()}>
          <ToastProvider>
            {getLayout(<Component {...pageProps} />)}
            {authModalInfo.isOpen && (
              <NotAuthenticatedModal
                {...authModalInfo}
                setAuthInfo={setAuthModalInfo}
              />
            )}
          </ToastProvider>
          {goftinoIsReady && <GoftinoBtn />}
        </ErrorBoundry>
      </Context.Provider>
    </>
  );
};

export default MyApp;
