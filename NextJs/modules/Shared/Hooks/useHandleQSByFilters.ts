import { useRouter } from 'next/router';
import { TFilterValue } from '../Models/Screener';

const useHandleQSByFilters = () => {
  const router = useRouter();
  const setQS = (filters: TFilterValue[]) => {
    let ids: string[] = [];
    let values: string[] = [];
    for (let obj of filters) {
      ids.push(obj.columnId.toString());
      let v = obj.value ?? '';
      v = JSON.stringify(obj.value);
      values.push(v);
    }
    router.replace(
      {
        pathname: router.pathname,
        query: { id: ids, value: values },
      },
      undefined,
      {
        shallow: true,
      }
    );
  };
  const clearQS = () => {
    router.replace(
      {
        pathname: router.pathname,
        query: null,
      },
      undefined,
      {
        shallow: true,
      }
    );
  };
  return {
    clearQS,
    setQS,
  };
};
export default useHandleQSByFilters;
