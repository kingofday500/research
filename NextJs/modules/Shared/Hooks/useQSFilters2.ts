import { useRouter } from 'next/router';
import { TFilter, TFilterInfo } from '../Models/Screener2';

const useQSFilters2 = (filters: TFilterInfo[]) => {
  const router = useRouter();
  return (): TFilter[] => {
    let qsFilters = [];
    let ids = Array.isArray(router.query.id)
      ? (router.query.id as string[])
      : [router.query.id as string]; // qs.getAll("id");
    let values = Array.isArray(router.query.value)
      ? (router.query.value as string[])
      : [router.query.value as string]; // qs.getAll("id");
    for (let i = 0; i < ids.length; i++) {
      let id = ids[i];
      const filter = filters.find((c) => c.id === parseInt(id));
      if (!filter) continue;
      qsFilters.push({
        ...filter,
        filterInfoId: filter.id,
        value: JSON.parse(values[i]),
      });
    }
    return qsFilters;
  };
};
export default useQSFilters2;
