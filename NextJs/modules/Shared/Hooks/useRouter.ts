import { useEffect } from 'react';
import Router from 'next/router';
import NProgress from 'nprogress';
const useNprogress = () => {
  useEffect(() => {
    const onRouteChangeStart = () => {
      NProgress.start();
    };
    const onRouteChangeError = () => {
      NProgress.done(false);
    };
    const onRouteChangeComplete = () => {
      NProgress.done(false);
    };
    NProgress.configure({ showSpinner: false });
    Router.events.on('routeChangeStart', onRouteChangeStart);
    Router.events.on('routeChangeError', onRouteChangeError);
    Router.events.on('routeChangeComplete', onRouteChangeComplete);
    return () => {
      Router.events.off('routeChangeStart', onRouteChangeStart);
      Router.events.off('routeChangeError', onRouteChangeError);
      Router.events.off('routeChangeComplete', onRouteChangeComplete);
    };
  });
};
export default useNprogress;
