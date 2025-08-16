import { MutableRefObject, useEffect } from 'react';
const useEffectAvoidFirstRerender = (
  effect: () => void,
  ref: MutableRefObject<any>,
  deps?: any[] | undefined
): void => {
  useEffect(() => {
    if (ref) return effect;
  }, deps);
};
export default useEffectAvoidFirstRerender;
