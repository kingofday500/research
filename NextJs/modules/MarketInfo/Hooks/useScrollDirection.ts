import useDebounceFunction from 'modules/Shared/Hooks/useDebounceFunction';
import { useEffect, useState } from 'react';
const useScrollDirection = () => {
  const [isScrollingUp, setIsScrollingUp] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [waiting, debouncedScroll] = useDebounceFunction({
    func: () => {
      const currentScrollPos = window.scrollY;
      setIsScrollingUp(currentScrollPos < prevScrollPos);
      setPrevScrollPos(currentScrollPos);
    },
    delay: 100,
  });
  useEffect(() => {
    document.addEventListener('scroll', debouncedScroll);
    return () => {
      document.removeEventListener('scroll', debouncedScroll);
    };
  }, [prevScrollPos]);

  return isScrollingUp;
};

export default useScrollDirection;
