import { useRouter } from 'next/router';
import { TFilterValue } from '../Models/Screener2';

const useHandleQSByFilters2 = () => {
  const router = useRouter();
  const setQS = (filters: TFilterValue[]) => {
    let ids: string[] = [];
    let values: string[] = [];
    for (let obj of filters) {
      ids.push(obj.filterInfoId.toString());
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
export default useHandleQSByFilters2;
