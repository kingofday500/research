import { useFiltering2 } from 'modules/Shared/Hooks/useFiltering2';
import { useContext, useEffect, useState } from 'react';
import MainContext from '../Contexts/MainContext';
import {
  //TBubbleDataItem,
  //TBubbleDataSery,
  TDataItem,
} from '../Models';
interface IUseBubbleData {
  originalData: TDataItem[];
}
const useBubbleData = (props: IUseBubbleData) => {
  // const { filtersInfo, filters, bubble } = useContext(MainContext);
  // const [info, setInfo] = useState<{
  //   loading: boolean;
  //   maxSize?: number;
  //   data: TBubbleDataSery[];
  // }>({
  //   loading: true,
  //   data: [],
  // });
  // const filter = useFiltering2({
  //   filtersInfo,
  //   recordIdProp: 'instrumentIsin',
  // });
  // useEffect(() => {
  //   const xKey = bubble.xKey;
  //   const yKey = bubble.yKey;
  //   const zKey = bubble.sizeKey;
  //   let fakeValue = 0;
  //   const records = filter({
  //     records: props.originalData,
  //     filters,
  //   });
  //   let maxSize;
  //   // console.log("records", records,props.originalData)
  //   const result: TBubbleDataSery[] = bubble.legends
  //     .filter((x) => !x.disabled)
  //     .map((relatedLegend) => {
  //       let items: TBubbleDataItem[] = [];
  //       for (let d of records.filter(
  //         (x) => x.bubbleLegend === relatedLegend.key
  //       )) {
  //         const z = zKey ? d[zKey as keyof typeof d] : 10;
  //         maxSize = !zKey ? Math.floor(window.outerWidth / 24) : undefined;
  //         const x = d[xKey as keyof typeof d];
  //         const y = d[yKey as keyof typeof d];
  //         if (
  //           typeof z === 'undefined' ||
  //           z === null ||
  //           typeof x === 'undefined' ||
  //           x === null ||
  //           typeof y === 'undefined' ||
  //           y === null
  //         )
  //           continue;
  //         const xValue = typeof x === 'string' ? parseFloat(x) : (x as number);
  //         const yValue = typeof y === 'string' ? parseFloat(y) : (y as number);
  //         const zValue = typeof z === 'string' ? parseFloat(z) : (z as number);
  //         if (xKey === 'bubbleLegend' || yKey === 'bubbleLegend')
  //           fakeValue += 1;
  //         items.push({
  //           ...d,
  //           name: d.instrumentName,
  //           x: xKey === 'bubbleLegend' ? fakeValue : xValue,
  //           y: yKey === 'bubbleLegend' ? fakeValue : yValue,
  //           z: zValue,
  //         });
  //       }
  //       fakeValue += 6;
  //       return {
  //         name: relatedLegend.value,
  //         color: relatedLegend.color,
  //         items: items.sort((a, b) => a.x - b.x),
  //       };
  //     });
  //   setInfo({
  //     loading: false,
  //     maxSize,
  //     data: result,
  //   });
  // }, [
  //   filters,
  //   props.originalData,
  //   bubble.legends,
  //   bubble.sizeKey,
  //   bubble.xKey,
  //   bubble.yKey,
  // ]);
  // return info;
};
export default useBubbleData;
