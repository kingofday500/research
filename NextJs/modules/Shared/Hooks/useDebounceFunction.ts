import { useRef, useState } from 'react';
const useDebounceFunction = ({
  func,
  delay,
}: {
  func: () => void;
  delay?: number;
}): [boolean, () => void] => {
  const to = useRef<NodeJS.Timeout>();
  const [waiting, toggleWaiting] = useState<boolean>(false);
  const newFunc = () => {
    toggleWaiting(true);
    if (to.current) {
      clearTimeout(to.current);
    }
    to.current = setTimeout(() => {
      toggleWaiting(false);
      func();
    }, delay);
  };
  return [waiting, newFunc];
};
export default useDebounceFunction;
