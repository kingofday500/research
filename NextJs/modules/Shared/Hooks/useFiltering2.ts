import isNan from 'helpers/utils/isNan';
//import { KeyValue } from 'modules/Shared/Models';
import {
  FilterTypeEnum,
  TFilterInfo,
  TFilterValue,
} from '../Models/Screener2';
interface IFilter {
  records: any[];
  filters?: TFilterValue[];
}
export const useFiltering2 = (props: {
  filtersInfo: TFilterInfo[];
  recordIdProp: string;
  groupedByColumnName?: string;
}): ((props: IFilter) => any[]) => {
  const filter = ({ records, filters }: IFilter) => {
    filters?.forEach((f) => {
      const col = props.filtersInfo.find((c) => c.id === f.filterInfoId);
      const name = col?.column;
      if (!name || f.value === null) return;
      const value = JSON.parse(f.value);
      switch (col.type) {
        case FilterTypeEnum.CheckBox:
        case FilterTypeEnum.ColoredCheckBox:
        case FilterTypeEnum.MultiSelect:
        case FilterTypeEnum.MultiSelectWithSort:
          records = records.filter((x) => {
            return (
              !x[props.recordIdProp] ||
              (x[props.recordIdProp] &&
                typeof x[name] !== 'undefined' &&
                x[name] !== null &&
                (value as any[])
                  .map((x) => x?.toString())
                  .includes(x[name].toString()))
            );
          });
          break;
        case FilterTypeEnum.SingleSelect:
        case FilterTypeEnum.ExactValue:
          records = records.filter(
            (x) =>
              x[props.recordIdProp] &&
              typeof x[name] !== 'undefined' &&
              x[name] !== null &&
              f.value === (isNan(x[name]) ? x[name] : x[name].toString())
          );
          break;
        case FilterTypeEnum.DateRange:
          const dates = value as [string | null, string | null];
          records = records.filter((x) => {
            if (!x[props.recordIdProp]) return true;
            if (typeof x[name] !== 'undefined' && x[name] !== null)
              return false;
            const from = dates[0] ? new Date(dates[0]).getTime() : null;
            const to = dates[1] ? new Date(dates[1]).getTime() : null;
            const value = new Date(x[name]).getTime();
            if (!!from && !!to) return value >= from && value <= to;
            if (!!to) return value <= to;
            else if (!!from) return value >= from;
            else return false;
          });
          break;
        case FilterTypeEnum.Boolean:
          records = records.filter(
            (x) =>
              !x[props.recordIdProp] ||
              (x[props.recordIdProp] &&
                typeof x[name] !== 'undefined' &&
                x[name] !== null &&
                value.toString() === x[name].toString())
          );
          break;
        case FilterTypeEnum.RadioButton:
          records = records.filter((x) => {
            if (!x[props.recordIdProp]) return true;
            const recordValue = x[name]?.toString();
            if (recordValue === 'true' || recordValue === 'false')
              return (
                typeof x[name] !== 'undefined' &&
                value.toString() === recordValue
              );
            //Check equlity
            else if (value.toString() === 'true')
              return !!recordValue; //check exist
            else if (value.toString() === 'false') return !recordValue;
            else return true;
          });
          break;
        case FilterTypeEnum.NumberRange:
        case FilterTypeEnum.NumberSlider:
          const ranges = value as [number | null | '', number | '' | null];
          if (
            ranges[0] !== null &&
            ranges[0] !== '' &&
            ranges[1] !== null &&
            ranges[1] !== ''
          ) {
            records = records.filter(
              (x) =>
                !x[props.recordIdProp] ||
                (x[props.recordIdProp] &&
                  typeof x[name] !== 'undefined' &&
                  x[name] !== null &&
                  x[name] >= (ranges[0] as number) &&
                  x[name] <= (ranges[1] as number))
            );
          } else if (ranges[1] !== null && ranges[1] !== '') {
            records = records.filter(
              (x) =>
                !x[props.recordIdProp] ||
                (x[props.recordIdProp] &&
                  x[name] !== null &&
                  x[name] <= (ranges[1] as number))
            );
          } else {
            records = records.filter(
              (x) =>
                !x[props.recordIdProp] ||
                (x[props.recordIdProp] &&
                  typeof x[name] !== 'undefined' &&
                  x[name] !== null &&
                  x[name] >= (ranges[0] as number))
            );
          }
          break;
        case FilterTypeEnum.Min:
          records = records.filter(
            (x) =>
              !x[props.recordIdProp] ||
              (x[props.recordIdProp] &&
                typeof x[name] !== 'undefined' &&
                x[name] !== null &&
                parseFloat(x[name]) >= parseFloat(value))
          );
          break;
        case FilterTypeEnum.SingleSelectWithToggle:
          records = records.filter((x) => {
            return (
              !x[props.recordIdProp] ||
              (x[props.recordIdProp] && (value === null || value === '')
                ? x[name]
                : x[name]?.toString() === value.toString())
            );
          });
          break;
        case FilterTypeEnum.SingleSelectNumberRange:
          const targetName = value[0] as string;
          const targetRanges = value[1] as [number | null, number | null];
          console.log(filters);
          if (targetRanges[0] !== null && targetRanges[1] !== null) {
            records = records.filter((x) => {
              return (
                !x[props.recordIdProp] ||
                (x[props.recordIdProp] &&
                  typeof x[targetName] !== 'undefined' &&
                  x[targetName] !== null &&
                  x[targetName] >= (targetRanges[0] as number) &&
                  x[targetName] <= (targetRanges[1] as number))
              );
            });
          } else if (targetRanges[1] !== null) {
            records = records.filter(
              (x) =>
                !x[props.recordIdProp] ||
                (x[props.recordIdProp] &&
                  typeof x[targetName] !== 'undefined' &&
                  x[targetName] !== null &&
                  x[targetName] <= (targetRanges[1] as number))
            );
          } else if (targetRanges[0] !== null) {
            records = records.filter(
              (x) =>
                !x[props.recordIdProp] ||
                (x[props.recordIdProp] &&
                  typeof x[targetName] !== 'undefined' &&
                  x[targetName] !== null &&
                  x[targetName] >= (targetRanges[0] as number))
            );
          }
          break;
        case FilterTypeEnum.MultiSelectSlider:
          const selectSliderValues = value as [any[], [number, number]];
          records = records.filter((x) => {
            if (!x[props.recordIdProp]) return true;
            if (!x[name]) return false;
            let values: { [key: string]: number } = {};
            x[name].split(/,(?=\D)/).forEach((part: string) => {
              let splitted = part.split(':');
              if (splitted.length !== 2) return;
              let [label, percentStr] = splitted;
              label = label.trim();
              const percentage = percentStr.match(/[0-9]+(?:\.[0-9]+)?/)?.[0];
              if (typeof percentage === 'undefined') return;
              values[label] = parseFloat(percentage);
            });

            let sum = selectSliderValues[0]
              .filter((x) => !!x)
              .reduce(
                (acc, x) => acc + (values[x as keyof typeof values] ?? 0),
                0
              );
            return (
              sum >= selectSliderValues[1][0] && sum <= selectSliderValues[1][1]
            );
          });
          break;
        default:
          break;
      }
    });
    // const listOfMultilineColIds = props.columns.filter(
    //   (x) => x.dataType === DataTypeEnum.Multiline
    // );
    // let multilineColFilter = filters
    //   ?.filter((x) =>
    //     listOfMultilineColIds.map((x) => x.id).includes(x.columnId)
    //   )
    //   .map((x) => {
    //     const col = listOfMultilineColIds.find((c) => c.id === x.columnId);
    //     return {
    //       id: x.columnId,
    //       filterType: col?.filterType!,
    //       value: x.value,
    //       name: col?.name!,
    //       data: col?.data!,
    //       priority: col?.filterOrder!,
    //     };
    //   })
    //   .sort((a, b) => a.priority - b.priority)?.[0];
    // if (multilineColFilter && multilineColFilter.value) {
    //   let values: any[] = [];
    //   values = (JSON.parse(multilineColFilter.value)[0] as string[]).map(
    //     (x) =>
    //       multilineColFilter!.data.find(
    //         (d: { Key: string; Value: string }) => d['Key'] === x
    //       ).Value
    //   );
    //   const orderedRecords = records.sort((a, b) => {
    //     if (
    //       !a[props.recordIdProp] ||
    //       !b[props.recordIdProp] ||
    //       (props.groupedByColumnName
    //         ? a[props.groupedByColumnName] !== b[props.groupedByColumnName]
    //         : false)
    //     ) {
    //       return 0;
    //     }
    //     const aValues = a[multilineColFilter!.name].split(',');
    //     const bValues = b[multilineColFilter!.name].split(',');
    //     let result = 0;
    //     for (let filterValue of values) {
    //       if (result !== 0) break;
    //       const aValue = aValues
    //         .find((x: any) => x.indexOf(filterValue) > -1)
    //         ?.split(':')?.[1];
    //       const bValue = bValues
    //         .find((x: any) => x.indexOf(filterValue) > -1)
    //         ?.split(':')?.[1];

    //       if (aValue && bValue) {
    //         result =
    //           result ||
    //           parseFloat(bValue.replace('%').trim()) -
    //             parseFloat(aValue.replace('%').trim());
    //         // console.log(`===${filterValue}:`)
    //         // console.log(result)
    //         // console.log(a)
    //         // console.log(b)
    //       } else if (
    //         typeof aValue !== 'undefined' &&
    //         typeof bValue === 'undefined'
    //       )
    //         return -1;
    //       else if (
    //         typeof aValue === 'undefined' &&
    //         typeof bValue !== 'undefined'
    //       )
    //         return 1;
    //     }
    //     //console.log("result", result);
    //     return result;
    //   });
    //   return orderedRecords;
    // } else return records;
    return records;
  };
  return filter;
};
