import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface RouteChangeHandler {
  (url: string): void;
}

const useRouteChange = (handler?: RouteChangeHandler) => {
  const [changeRoute, setChangeRoute] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      if (handler) handler(url);
      setChangeRoute(true);
    };

    router.events.on('routeChangeComplete', handleRouteChange);

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
      setChangeRoute(false);
    };
  }, [handler, router.events]);

  return changeRoute;
};

export default useRouteChange;
