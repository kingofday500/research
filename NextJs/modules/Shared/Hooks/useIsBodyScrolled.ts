import { useEffect, useState } from 'react';
interface IUseIsBodyScrolled {
  hideHeaderShadowAfterScroll?: boolean;
  minScroll?: number;
  callBack?: () => void;
}
const useIsBodyScrolled = (props?: IUseIsBodyScrolled) => {
  const [isBodyScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((prev) => {
        const isScrolled = window.scrollY > (props?.minScroll ?? 0);
        if (isScrolled !== prev) {
          props?.callBack?.();
          const headerElement = document?.getElementsByTagName('header');
          if (props?.hideHeaderShadowAfterScroll) {
            if (isScrolled) {
              headerElement[0]?.classList?.add('menu-shadow-unset');
            } else {
              headerElement[0]?.classList?.remove('menu-shadow-unset');
            }
          }
          return isScrolled;
        }
        return prev;
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return isBodyScrolled;
};
export default useIsBodyScrolled;
