import { convertTimeToDate } from 'helpers/utils/date';
import { StockChart } from 'highcharts';
import { ctxIndustry } from 'modules/MarketOverview/Context';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';

const useInOutCashFlowData = () => {
  const ctx = useContext(ctxIndustry);
  const [valueSelect, setValueSelect] = useState(ctx?.candle[0].key);
  const chartRef = useRef<{ getChartInstance: StockChart } | null>(null);

  const manipulateData = useMemo(() => {
    if (!ctx?.candle) return [];
    const selectData = ctx?.candle.find((item) => item.key === valueSelect);
    // return selectData?.value.map(item=>item)
    const newOhlc = [];
    const dataLengthOhlc = selectData?.value?.length ?? 0;

    for (let i = 0; i < dataLengthOhlc; i++) {
      const spitedString = selectData?.value[i].split('|') ?? [];
      const date = spitedString[0];
      // const [h, m] = date.split(':');
      const currentDate = new Date();
      newOhlc.push([
        convertTimeToDate(date, currentDate),
        +spitedString[1], // open
        +spitedString[2], // high
        +spitedString[3], // low
        +spitedString[4], // close
        +spitedString[5], // line value
      ]);
    }
    return newOhlc;
  }, [valueSelect]);
  // console.log(ctx?.candle)
  useEffect(() => {
    if (chartRef.current?.getChartInstance) {
      chartRef.current?.getChartInstance.update({
        series: [
          {
            type: 'spline',
            name: '',
            lineWidth: 2,
            data: manipulateData.map((item) => [item[0], item[5]]),
            yAxis: 0,
          },
          {
            type: 'candlestick',
            name: '',
            data: manipulateData,
            yAxis: 1,
            // visible: checked,
          },
        ],
      });
    }
  }, [manipulateData]);
  return {
    lineData: manipulateData.map((item) => [item[0], item[5]]),
    candleData: manipulateData,
    options: ctx?.candle
      .map((item) => ({ label: item.key, value: item.key }))
      .sort((a, b) => a.label.localeCompare(b.label, 'fa')),
    valueSelect,
    setValueSelect,
    chartRef,
  };
};

export default useInOutCashFlowData;
