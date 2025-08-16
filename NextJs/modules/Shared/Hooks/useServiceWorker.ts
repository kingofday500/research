import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { version } from 'package.json';
import { useEffect } from 'react';

const useServiceWorker = () => {
  useEffect(() => {
    if (
      'serviceWorker' in navigator &&
      isFeatureConfirmed(featuresEnum.service_worker)
    ) {
      navigator.serviceWorker
        .register(
          `/service-worker.js?version=${encodeURIComponent(version)}`
        )
        .then((registration) => {
          console.log(
            `serveice woker registered with scope ${registration.scope}`
          );
        });
    }
  }, []);
};
export default useServiceWorker;
