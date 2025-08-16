import { TSearchTextSetter } from 'modules/Shared/Models/Screener';
import { useCallback, useRef } from 'react';

const useSearch = () => {
  const searchTextRef = useRef<string>('');
  const subscribers = useRef<Map<string, TSearchTextSetter>>(new Map());
  const afterSearchTextChanged = useCallback((newSearchedText: string) => {
    searchTextRef.current = newSearchedText;
    subscribers.current.forEach((setter) => setter(newSearchedText));
  }, []);
  const addSubscriber = useCallback(
    (key: string, setter: TSearchTextSetter) => {
      setter(searchTextRef.current);
      subscribers.current.set(key, setter);
    },
    []
  );
  const removeSubscriber = useCallback((key: string) => {
    subscribers.current.delete(key);
  }, []);
  return {
    searchTextRef,
    afterSearchTextChanged,
    addSubscriber,
    removeSubscriber,
  };
};
export default useSearch;
