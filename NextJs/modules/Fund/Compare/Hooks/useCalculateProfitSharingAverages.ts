import { useMemo } from 'react';
import { TTypeData } from '../Components/Content/ProfitSharing';
import useFindColor from '../Hooks/useFindColor';
import useFindName from '../Hooks/useFindName';
import { ComparePtofitSharingResult, IprofitSharingData } from '../Models';

interface Filter {
  dates: [Date | null, Date | null];
}

export default function useCalculateProfitSharingAverages(
  data: IprofitSharingData | null,
  type: TTypeData,
  filter: Filter,
) {
  const findName = useFindName();
  const findColor = useFindColor();
  return useMemo(() => {
    if (!data) return [];
    return Object.keys(data).map((k) => {
      const filteredData =
        data[k].data.filter(
          (x) =>
            (filter.dates[0] ? x.date >= filter.dates[0].getTime() : true) &&
            (filter.dates[1] ? x.date <= filter.dates[1].getTime() : true)
        ) ?? [];

      const filteredSum = filteredData.reduce((acc, x) => {
        let v: number | null = 0;
        switch (type) {
          case 'effective':
            v = x.effectPercent;
            break;
          case 'yearly':
            v = x.yearlyPercent;
            break;
          default:
            v = x.value;
            break;
        }
        return (v ?? 0) + acc;
      }, 0);

      const average = Math.floor(filteredSum / filteredData.length) || 0;
      return {
        name: findName(k),
        average,
        color: findColor(k) ?? '',
      };
    });
  }, [data, type, filter.dates]);
}
