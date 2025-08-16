import { Chart } from 'chart.js';
import sharedContext from 'modules/Shared/Context';
import useSocketRoom from 'modules/Shared/Hooks/useSocketRoom';
import {
  StockClosePriceLiveInfo,
  StockLastPriceLiveInfo,
  WebSocketEvents,
  rooms,
} from 'modules/Shared/Models/WebSocket';
import { useCallback, useContext, useEffect, useRef } from 'react';
import {
  DataItem,
  ModesEnum,
  ShowCaseOption,
  SizeOption,
  TShowCaseLegends,
} from '../model';
import { toCamelCase } from 'helpers/utils/string';
interface IUseSymbolLiveData {
  mode: ModesEnum;
  chartRef: any;
  originalData: DataItem[];
  heatMap: {
    size: SizeOption | null;
    showCase: ShowCaseOption | null;
    showCaseLegends?: TShowCaseLegends[];
  };
  bubble: {
    size: SizeOption;
    x: ShowCaseOption;
    y: ShowCaseOption;
  };
}
const useSymbolLiveData = (props: IUseSymbolLiveData) => {
  useSocketRoom(rooms.closeAndLastPrice);
  const lastLiveData = useRef<Map<string, any>>(new Map());
  const lastUpdateTime = useRef<number>(Date.now());
  const { socket } = useContext(sharedContext);
  const updateWithLastData = useCallback(
    (mode: ModesEnum, event: string, chart: any) => {
      if (mode === 'heatmap') {
        let chartNeedsUpdate = false;
        let tree = (chart?.data.datasets[0] as any)?.tree;
        if (!tree) return;
        for (const [key, liveData] of lastLiveData.current) {
          const index = tree.findIndex((x: any) => x.instrumentIsin === key);
          if (index === -1) {
            continue;
          }
          let newValue: number | null = null;
          let newShowCaseValue: number | null = null;
          if (props.heatMap.size?.pushEventName === event) {
            const size = liveData[
              props.heatMap.size.pushEventProp as keyof typeof liveData
            ] as number | null;
            newValue = size;
          }
          if (props.heatMap.showCase?.pushEventName === event) {
            const showCase = liveData[
              props.heatMap.showCase.pushEventProp as keyof typeof liveData
            ] as number | null;
            newShowCaseValue = showCase;
          }

          if (
            (typeof newValue === 'undefined' || newValue === null) &&
            (typeof newShowCaseValue === 'undefined' ||
              newShowCaseValue === null)
          ) {
            continue;
          }
          let color: string | null = null;
          if (
            typeof newShowCaseValue !== 'undefined' &&
            newShowCaseValue !== null
          ) {
            let relatedLegend = props.heatMap.showCaseLegends?.find((x) => x.key === props.heatMap.showCase?.key)
              ?.legends?.find(
                (l) =>
                  (typeof l.from !== 'undefined' && l.from !== null
                    ? newShowCaseValue! > l.from
                    : true) &&
                  (typeof l.to !== 'undefined' && l.to !== null
                    ? newShowCaseValue! <= l.to
                    : true)
              );
            if (relatedLegend && !relatedLegend.disabled) {
              color = relatedLegend.color;
            }
            chartNeedsUpdate = true;
            tree[index] = {
              ...tree[index],
              ...liveData,
              color: color ?? tree[index].color,
              value:
                typeof newValue !== 'undefined' && newValue !== null
                  ? newValue
                  : tree[index].value,
              showCaseValue:
                typeof newShowCaseValue !== 'undefined' &&
                newShowCaseValue !== null
                  ? newShowCaseValue
                  : tree[index].showCaseValue,
            };
          }
        }
        if (chartNeedsUpdate) {
          chart?.update();
        }
      } else {
        const series = props.chartRef?.current.series;
        if (!series) return;
        for (const [key, liveData] of lastLiveData.current) {
          let point;
          for (let sery of series) {
            point = sery.data.find((d: any) => d.instrumentIsin === key);
            if (point) break;
          }
          if (!point) continue;
          const originalData = props.originalData.find(
            (x) => x.instrumentIsin === point.instrumentIsin
          );
          if (!originalData) continue;
          let newSize: number | null = null;
          let newX: number | null = null;
          let newY: number | null = null;
          if (props.bubble.size?.pushEventName === event) {
            newSize = liveData[
              props.bubble.size.pushEventProp as keyof typeof liveData
            ] as number | null;
          }
          if (props.bubble.x?.pushEventName === event) {
            newX = liveData[
              props.bubble.x.pushEventProp as keyof typeof liveData
            ] as number | null;
          }
          if (props.bubble.y?.pushEventName === event) {
            newY = liveData[
              props.bubble.y.pushEventProp as keyof typeof liveData
            ] as number | null;
          }
          if (
            (typeof newSize === 'undefined' || newX === null) &&
            (typeof newX === 'undefined' || newX === null) &&
            (typeof newY === 'undefined' || newY === null)
          )
            continue;
          const newPoint = {
            ...originalData,
            x: typeof newX !== 'undefined' && newX !== null ? newX : point.x,
            y: typeof newY !== 'undefined' && newY !== null ? newY : point.y,
            z:
              typeof newSize !== 'undefined' && newSize !== null
                ? newSize
                : point.z,
          };
          point.update(newPoint);
        }
      }
      lastLiveData.current = new Map();
    },
    [props.heatMap, props.bubble]
  );
  const handleUpdate = (data: any, event: string) => {
    if (!props.chartRef?.current) return;
    if (props.mode === 'heatmap') {
      const storedItem = lastLiveData.current.get(data.instrumentIsin);
      lastLiveData.current.set(
        data.instrumentIsin,
        storedItem ? { ...storedItem, ...data } : data
      );
      if (Date.now() > lastUpdateTime.current + 5 * 1000) {
        const chart = Chart.getChart(props.chartRef.current);
        lastUpdateTime.current = Date.now();
        updateWithLastData(ModesEnum.heatmap, event, chart);
      }
    } else {
      const storedItem = lastLiveData.current.get(data.instrumentIsin);
      lastLiveData.current.set(
        data.instrumentIsin,
        storedItem ? { ...storedItem, ...data } : data
      );
      if (Date.now() > lastUpdateTime.current + 5 * 1000) {
        lastUpdateTime.current = Date.now();
        updateWithLastData(ModesEnum.bubble, event, props.chartRef);
      }
    }
  };
  useEffect(() => {
    if (!socket) return;
    const handleStockLastPrice = (data: StockLastPriceLiveInfo) => {
      //console.log('StockLastPrice', data);
      handleUpdate(data, toCamelCase(WebSocketEvents.stockLastPrice));
    };
    const handleStockClosingPrice = (data: StockClosePriceLiveInfo) => {
      handleUpdate(data, toCamelCase(WebSocketEvents.stockClosePrice));
    };
    socket
      .off(WebSocketEvents.stockLastPrice, handleStockLastPrice)
      .on(WebSocketEvents.stockLastPrice, handleStockLastPrice);
    socket
      .off(WebSocketEvents.stockClosePrice, handleStockClosingPrice)
      .on(WebSocketEvents.stockClosePrice, handleStockClosingPrice);
    return () => {
      if (socket) {
        socket.off(WebSocketEvents.stockLastPrice, handleStockLastPrice);
        socket.off(WebSocketEvents.stockClosePrice, handleStockClosingPrice);
        //if (isinList)
        //socket.emit(WebSocketEvents.leaveRooms, isinList.map(isin => rooms.stock(isin)));
      }
    };
  }, [
    socket,
    props.mode,
    props.heatMap.showCase,
    props.heatMap.showCaseLegends,
    props.heatMap.size,
    props.bubble.size,
    props.bubble.x,
    props.bubble.y,
  ]);
};
export default useSymbolLiveData;
