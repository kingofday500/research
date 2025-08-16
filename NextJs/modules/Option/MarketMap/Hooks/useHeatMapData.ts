import { TreemapController, TreemapElement } from 'chartjs-chart-treemap';
import { useFiltering2 } from 'modules/Shared/Hooks/useFiltering2';
import { useContext, useEffect, useLayoutEffect, useState } from 'react';
import MainContext from '../Contexts/MainContext';
import { TDataItem, TreeMapDataItem } from '../Models';
import { Chart, registerables } from 'chart.js';

interface IUseHeatMapData {
  originalData: TDataItem[];
}
const useHeatMapData = (props: IUseHeatMapData) => {
  const { filtersInfo, filters, heatMap } = useContext(MainContext);
  const [info, setInfo] = useState<{
    loading: boolean;
    data: TreeMapDataItem[];
  }>({
    loading: true,
    data: [],
  });
  const filter = useFiltering2({
    filtersInfo,
    recordIdProp: 'optionIsin',
  });
  useEffect(() => {
    Chart.register(...registerables);
    Chart.register(TreemapController, TreemapElement);
  }, []);
  useLayoutEffect(() => {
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
        let relatedLegend = heatMap.showCase?.legends?.find((l) =>
          typeof l.exactValue !== 'undefined'
            ? l.exactValue === showCaseValue
            : (typeof l.from !== 'undefined' && l.from !== null
                ? (showCaseValue as number) > l.from
                : true) &&
              (typeof l.to !== 'undefined' && l.to !== null
                ? (showCaseValue as number) <= l.to
                : true)
        );
        if (!relatedLegend || !!relatedLegend.disabled) continue;
        result.push({
          ...x,
          color: relatedLegend.color,
          value: Math.abs(v),
          originalSizeValue: v,
          showCaseValue: showCaseValue,
        });
      }
    }
    setInfo({
      loading: false,
      data: filter({
        records: result,
        filters: filters,
      }),
    });
  }, [filters, props.originalData, heatMap.size, heatMap.showCase]);
  return info;
};
export default useHeatMapData;
