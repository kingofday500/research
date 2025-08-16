import {
  FilterTypeEnum,
  TFilter,
  TFilterInfo,
  TTopFilter,
} from 'modules/Shared/Models/Screener2';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useMemo, useState } from 'react';
interface IUserFilter {
  filtersInfo: TFilterInfo[];
  topFilter?: TTopFilter;
}
const useFilters = (props: IUserFilter) => {
  const router = useRouter();
  const getQSFilters = useCallback(() => {
    let qsFilters: TFilter[] = [];
    const ids = router.query.id;
    const values = router.query.value;
    if (Array.isArray(ids) && Array.isArray(values)) {
      for (let i = 0; i < ids.length; i++) {
        let id = ids[i];
        const filter = props.filtersInfo.find((c) => c.id === parseInt(id));
        if (!filter) continue;
        qsFilters.push({
          ...filter,
          filterInfoId: filter.id,
          value: JSON.parse(values[i]),
        });
      }
    } else {
      const filter = props.filtersInfo.find(
        (c) => c.id === parseInt(ids as string)
      );
      if (filter) {
        qsFilters.push({
          ...filter,
          filterInfoId: filter.id,
          value: JSON.parse(values as string),
        });
      }
    }
    return qsFilters;
  }, []);
  const [filters, setFilters] = useState<TFilter[]>(getQSFilters());
  const defaultActiveTopFilter = useMemo(() => {
    let newActiveTopFilterIdx = -1;
    props.topFilter?.data
      .filter((x) => x.preDefinedValues.length === filters.length)
      .forEach((f, idx) => {
        let conditioMet = f.preDefinedValues.every(
          (x) =>
            ~filters.findIndex((y) => {
              if (
                x.filterInfoId !== y.filterInfoId ||
                x.value === null ||
                y.value === null
              )
                return false;
              switch (y.type) {
                case FilterTypeEnum.CheckBox:
                case FilterTypeEnum.ColoredCheckBox:
                  const value1 = JSON.parse(x.value) as any[];
                  const value2 = JSON.parse(y.value) as any[];
                  return (
                    value1.length === value2.length &&
                    value1.every((v1) =>
                      value2.map((v2) => v2.toString()).includes(v1.toString())
                    )
                  );
              }
            })
        );
        if (conditioMet) {
          newActiveTopFilterIdx = idx;
          return false;
        }
      });
    if (~newActiveTopFilterIdx) {
      return newActiveTopFilterIdx.toString();
    }
    return null;
  }, []);
  useEffect(() => {
    setFilters(getQSFilters());
  }, []);
  return {
    filters,
    setFilters,
    defaultActiveTopFilter,
  };
};
export default useFilters;
