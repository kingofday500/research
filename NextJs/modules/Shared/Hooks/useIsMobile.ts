import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { useLayoutEffect, useState } from 'react';

const useIsMobile = (isMobileByDefault: boolean = true) => {
  const [isMobile, toggleIsMobile] = useState(isMobileByDefault);
  useLayoutEffect(() => {
    toggleIsMobile(detectingIsMobile());
  }, []);
  return isMobile;
};
export default useIsMobile;
