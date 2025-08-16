import { ScreenerContext } from 'modules/Shared/Context/Screener';
import { useContext, useMemo } from 'react';
interface IUseDonutData {
  columnId: number;
  value?: string;
  columnData: any;
}
const useDonutData = (props: IUseDonutData) => {
  const { filters } = useContext(ScreenerContext);
  return useMemo(() => {
    const relatedFilter = filters.find((x) => x.columnId === props.columnId);
    let options: any[] = [];
    props.value?.split(',').forEach((line) => {
      const [key, value] = line.split(':');
      const option = props.columnData.find((x: any) => x.Value === key)!;
      if (!option) {
        return;
      }
      options.push({
        Key: option.Key,
        label: key,
        Value: parseFloat(value.replace('%', '')),
      });
    });
    if (relatedFilter?.value && props.value && props.columnData) {
      const parsedValue = JSON.parse(relatedFilter?.value);
      const optionIds = parsedValue[0] as string[];
      options = options.filter((opt) => optionIds.includes(opt.Key));
    }
    return options.map((x) => ({
      Key: x.label,
      Value: x.Value,
    }));
  }, [filters, props.value, props.columnData, props.columnId]);
};
export default useDonutData;
