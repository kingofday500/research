import { useEffect } from 'react';

const useRemoveShadowInHeader = (isIntersecting: boolean) => {
  useEffect(() => {
    const headerElement = document?.getElementsByTagName('header');
    !isIntersecting
      ? headerElement[0]?.classList?.add('menu-shadow-unset')
      : headerElement[0]?.classList?.remove('menu-shadow-unset');
  }, [isIntersecting]);
};

export default useRemoveShadowInHeader;
