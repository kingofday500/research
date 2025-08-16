import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import { useContext, useMemo } from 'react';
interface IUseDonutData {
  column: string;
  value?: string;
  //columnData: any;
}
const useDonutData = (props: IUseDonutData) => {
  const { filters,filtersInfo } = useContext(ScreenerContext);
  return useMemo(() => {
    const relatedFilterInfo = filtersInfo.find(x=>x.column === props.column);
    const relatedFilter = filters.find((x) => x.column === props.column);
    let options: any[] = [];
    props.value?.split(',').forEach((line) => {
      const [key, value] = line.split(':');
      const option = (relatedFilterInfo?.data as string[]).find((x: any) => x === key)!;
      if (!option) {
        return;
      }
      options.push({
        Key: option,
        label: key,
        Value: parseFloat(value.replace('%', '')),
      });
    });
    if (relatedFilter?.value && props.value && props.column) {
      const parsedValue = JSON.parse(relatedFilter?.value);
      const optionIds = parsedValue[0] as string[];
      options = options.filter((opt) => optionIds.includes(opt.Key));
    }
    return options.map((x) => ({
      Key: x.label,
      Value: x.Value,
    }));
  }, [filters, props.value, props.column, props.column]);
};
export default useDonutData;
