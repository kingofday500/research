import routes, { navigateTo } from 'config/routes';
import { useRouter } from 'next/router';
import { useLayoutEffect, useState } from 'react';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';

const useActiveFooterMenu = () => {
  const router = useRouter();

  const getActiveMenu = (path: string) => {
    if (~path.indexOf(routes.marketOverview)) {
      return routes.marketOverview;
    } else if (~path.indexOf(routes.fundScreener)) {
      return routes.fundScreener;
    } else if (~path.indexOf(routes.fundScreenerEtf)) {
      return routes.fundScreenerEtf;
    } else if (~path.indexOf(routes.stockScreener)) {
      return routes.stockScreener;
    } else if (path === navigateTo.home) {
      return 'home';
    }
    return 'more';
  };

  const [activeMenu, setActiveMenu] = useState<string | null>(() =>
    getActiveMenu(router.pathname)
  );

  useLayoutEffect(() => {
    if (!detectingIsMobile()) {
      setActiveMenu(null);
      return;
    }
    const handleRouteChange = (url: string) => {
      setActiveMenu(getActiveMenu(url.split('?')[0]));
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, []);

  return activeMenu;
};

export default useActiveFooterMenu;
