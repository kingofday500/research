import {
  FilterTypeEnum,
  TColumn,
  TPreDefinedValue,
  TTopFilter,
} from 'modules/Shared/Models/Screener';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useMemo, useState } from 'react';
interface IUserFilter {
  columns: TColumn[];
  topFilter?: TTopFilter;
}
const useFilters = (props: IUserFilter) => {
  const router = useRouter();
  const getQSFilters = useCallback(() => {
    let qsFilters = [];
    const ids = router.query.id;
    const values = router.query.value;
    if (Array.isArray(ids) && Array.isArray(values)) {
      for (let i = 0; i < ids.length; i++) {
        let id = ids[i];
        const col = props.columns.find((c) => c.id === parseInt(id));
        if (!col) continue;
        qsFilters.push({
          id: col.id,
          title: col.filterTitle,
          filterType: col.filterType,
          data: col.data,
          value: JSON.parse(values[i]),
        });
      }
    } else {
      const col = props.columns.find((c) => c.id === parseInt(ids as string));
      if (col) {
        qsFilters.push({
          id: col.id,
          title: col.filterTitle,
          filterType: col.filterType,
          data: col.data,
          value: JSON.parse(values as string),
        });
      }
    }
    return qsFilters.map((x) => ({
      ...x,
      columnId: x.id,
    })) as TPreDefinedValue[];
  }, []);
  const [filters, setFilters] = useState<TPreDefinedValue[]>(getQSFilters());
  const defaultActiveTopFilter = useMemo(() => {
    let newActiveTopFilterIdx = -1;
    props.topFilter?.data
      .filter((x) => x.preDefinedValues.length === filters.length)
      .forEach((f, idx) => {
        let conditioMet = f.preDefinedValues.every(
          (x) =>
            ~filters.findIndex((y) => {
              if (
                x.columnId !== y.columnId ||
                x.value === null ||
                y.value === null
              )
                return false;
              switch (y.filterType) {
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
