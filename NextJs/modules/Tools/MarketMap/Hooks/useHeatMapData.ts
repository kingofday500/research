import { useFiltering } from 'modules/Shared/Hooks/useFiltering';
import { useContext, useEffect, useState } from 'react';
import { MainContext } from '../context';
import { DataItem, TreeMapDataItem } from '../model';
import { Chart, registerables } from 'chart.js';
import { TreemapController, TreemapElement } from 'chartjs-chart-treemap';

interface IUseHeatMapData {
  selectedSector: string | null;
  originalData: DataItem[];
}
const useHeatMapData = (props: IUseHeatMapData) => {
  //console.log("useHeatMapData",props.originalData)
  const { columns, filters, heatMap } = useContext(MainContext);
  const [info, setInfo] = useState<{
    loading: boolean;
    data: TreeMapDataItem[];
  }>({
    loading: true,
    data: [],
  });
  const filter = useFiltering({
    columns,
    recordIdProp: 'instrumentIsin',
  });
  useEffect(() => {
    Chart.register(...registerables);
    Chart.register(TreemapController, TreemapElement);
  }, []);
  useEffect(() => {
    let result: TreeMapDataItem[] = [];
    const showCaseKey = heatMap.showCase?.key;
    if (showCaseKey) {
      for (let x of props.originalData) {
        const sizeValue = heatMap.size?.key
          ? x[heatMap.size.key as keyof typeof x]
          : 10;
        const showCaseValue = x[showCaseKey as keyof typeof x];
        if (
          typeof sizeValue === 'undefined' ||
          sizeValue === null ||
          typeof showCaseValue === 'undefined' ||
          showCaseValue === null
        )
          continue;
        const v =
          typeof sizeValue === 'string'
            ? parseFloat(sizeValue)
            : (sizeValue as number);
        let relatedLegend = heatMap.showCaseLegends
          ?.find((x) => x.key === showCaseKey)
          ?.legends?.find(
            (l) =>
              (typeof l.from !== 'undefined' && l.from !== null
                ? showCaseValue > l.from
                : true) &&
              (typeof l.to !== 'undefined' && l.to !== null
                ? showCaseValue <= l.to
                : true)
          );
        if (!relatedLegend || !!relatedLegend.disabled) continue;
        result.push({
          ...x,
          color: relatedLegend.color,
          value: Math.abs(v),
          originalSizeValue: v,
          showCaseValue: x[showCaseKey as keyof typeof x],
        });
      }
    }
    setInfo({
      loading: false,
      data: filter({
        records: result,
        filters,
      }),
    });
  }, [filters, props.originalData, heatMap.size, heatMap.showCase]);
  return info;
};
export default useHeatMapData;
