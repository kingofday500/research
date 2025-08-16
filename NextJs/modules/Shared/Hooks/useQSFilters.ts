import { useRouter } from 'next/router';
import { TColumn, TPreDefinedValue } from '../Models/Screener';

const useQSFilters = (columns: TColumn[]) => {
  const router = useRouter();
  return (): TPreDefinedValue[] => {
    let qsFilters = [];
    let ids = Array.isArray(router.query.id)
      ? (router.query.id as string[])
      : [router.query.id as string]; // qs.getAll("id");
    let values = Array.isArray(router.query.value)
      ? (router.query.value as string[])
      : [router.query.value as string]; // qs.getAll("id");
    for (let i = 0; i < ids.length; i++) {
      let id = ids[i];
      const col = columns.find((c) => c.id === parseInt(id));
      if (!col) continue;
      qsFilters.push({
        id: col.id,
        title: col.filterTitle,
        filterType: col.filterType,
        data: col.data,
        value: JSON.parse(values[i]),
      });
    }
    let mustBeInState = qsFilters.map((x) => ({
      ...x,
      columnId: x.id,
    })) as TPreDefinedValue[];
    return mustBeInState;
  };
};
export default useQSFilters;
