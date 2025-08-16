import log from 'helpers/utils/log';
import sharedContext from 'modules/Shared/Context';
import {
  LiveDataDispatcher,
  LiveDataProp,
  TSymbolDispatcher,
} from 'modules/Shared/Models';
import {
  StockClosePriceLiveInfo,
  StockLastPriceLiveInfo,
  TBestLimit,
  TBestLimitIntegration,
  WebSocketEvents,
  rooms,
} from 'modules/Shared/Models/WebSocket';
import {
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Ctx from './index';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';

const ContextProvider = ({
  children,
  isinList,
}: {
  children: ReactNode;
  isinList?: string[];
}) => {
  const { socket } = useContext(sharedContext);
  const [isins, setIsins] = useState(isinList);
  const subscriers = useRef<{
    [key in WebSocketEvents]?: Map<
      string,
      Map<LiveDataProp, LiveDataDispatcher[]>
    >;
  }>({});
  const clear = useCallback(() => {
    subscriers.current = {};
  }, []);
  const sub = useCallback(
    ({
      event,
      id,
      prop,
      updater,
    }: {
      event: WebSocketEvents;
      id: string;
      prop: LiveDataProp;
      updater: LiveDataDispatcher;
    }) => {
      //log("sub",id)
      let e = subscriers.current[event];
      if (!e) {
        subscriers.current = {
          ...subscriers.current,
          [event]: new Map([[id, new Map([[prop, [updater]]])]]),
        };
      } else {
        let idSet = subscriers.current[event]?.get(id);
        if (!idSet) {
          subscriers.current[event]?.set(id, new Map([[prop, [updater]]]));
        } else {
          let updaters = idSet.get(prop);
          if (updaters) idSet.set(prop, [...updaters, updater]);
          else idSet.set(prop, [updater]);
        }
      }
    },
    []
  );
  const unsub = useCallback(
    ({
      event,
      id,
      prop,
    }: {
      event: WebSocketEvents;
      id: string;
      prop: LiveDataProp;
    }) => {
      //log("unsub",id)
      let e = subscriers.current?.[event];
      if (e) {
        let idSet = e.get(id);
        if (idSet) idSet.delete(prop);
      }
    },
    []
  );
  useEffect(() => {
    if (!socket || !isFeatureConfirmed(featuresEnum.socket)) return;
    const handleStockLastPrice = (data: StockLastPriceLiveInfo) => {
      log('Last Price: ', data);
      const e = subscriers.current[WebSocketEvents.stockLastPrice];
      if (e) {
        const idSet = e.get(data.instrumentIsin);
        idSet?.get('lastPrice')?.forEach((updater) => {
          (updater as TSymbolDispatcher)?.(data.lastPrice);
        });
        idSet?.get('lastPriceChangePercent')?.forEach((updater) => {
          (updater as TSymbolDispatcher)?.(data.lastPriceChangePercent);
        });
        idSet?.get('bl')?.forEach((updater) => {
          if (typeof data.bl !== 'undefined')
            (updater as TSymbolDispatcher)?.(data.bl);
        });
        idSet?.get('sns')?.forEach((updater) => {
          if (typeof data.sns !== 'undefined')
            (updater as TSymbolDispatcher)?.(data.sns);
        });
        idSet?.get('snsdt')?.forEach((updater) => {
          if (typeof data.snsdt !== 'undefined')
            (updater as TSymbolDispatcher)?.(data.snsdt);
        });
      }
    };
    const handleStockClosingPrice = (data: StockClosePriceLiveInfo) => {
      log('Closing Price: ', data);
      const e = subscriers.current[WebSocketEvents.stockClosePrice];
      if (e) {
        const isinSet = e.get(data.instrumentIsin);
        isinSet?.get('closePrice')?.forEach((updater) => {
          (updater as TSymbolDispatcher)?.(data.closePrice);
        });
        isinSet?.get('closePriceChangePercent')?.forEach((updater) => {
          (updater as TSymbolDispatcher)?.(data.closePriceChangePercent);
        });
        isinSet?.get('totalTradeValue')?.forEach((updater) => {
          (updater as TSymbolDispatcher)?.(data.totalTradeValue);
        });
        isinSet?.get('tradesNumber')?.forEach((updater) => {
          (updater as TSymbolDispatcher)?.(data.tradesNumber);
        });
        isinSet?.get('tradesQuantity')?.forEach((updater) => {
          (updater as TSymbolDispatcher)?.(data.tradesQuantity);
        });
      }
    };
    const handleBestLimit = (data: TBestLimit) => {
      log('Best Limit: ', data);
      const e = subscriers.current[WebSocketEvents.stockBestLimit];
      if (e) {
        const isinSet = e.get(data.instrumentIsin);
        isinSet?.get('bestLimits')?.forEach((updater) => {
          updater?.(data.bestLimits);
        });
      }
    };
    const handleBestLimitIntegration = (data: TBestLimitIntegration) => {
      log('Best Limit Integration: ', data);
      const e = subscriers.current[WebSocketEvents.bestLimitIntegration];
      if (e) {
        const isinSet = e.get(data.instrumentIsin);
        isinSet?.get('bestLimitIntegration')?.forEach((updater) => {
          updater?.(data);
        });
      }
    };
    socket
      .off(WebSocketEvents.stockLastPrice, handleStockLastPrice)
      .on(WebSocketEvents.stockLastPrice, handleStockLastPrice);
    socket
      .off(WebSocketEvents.stockClosePrice, handleStockClosingPrice)
      .on(WebSocketEvents.stockClosePrice, handleStockClosingPrice);
    socket
      .off(WebSocketEvents.stockBestLimit, handleBestLimit)
      .on(WebSocketEvents.stockBestLimit, handleBestLimit);
    socket
      .off(WebSocketEvents.bestLimitIntegration, handleBestLimitIntegration)
      .on(WebSocketEvents.bestLimitIntegration, handleBestLimitIntegration);
    // if (isinList)
    //     socket.emit(WebSocketEvents.joinRoom, isinList.map(isin => rooms.stock(isin)));
    return () => {
      log('unmounted');
      subscriers.current = {};
      if (socket) {
        socket.off(WebSocketEvents.stockLastPrice, handleStockLastPrice);
        socket.off(WebSocketEvents.stockClosePrice, handleStockClosingPrice);
        socket.off(WebSocketEvents.stockBestLimit, handleStockClosingPrice);
        socket.off(
          WebSocketEvents.bestLimitIntegration,
          handleBestLimitIntegration
        );
        //if (isinList)
        //socket.emit(WebSocketEvents.leaveRooms, isinList.map(isin => rooms.stock(isin)));
      }
    };
  }, [socket]);
  useEffect(() => {
    if (!socket || !isFeatureConfirmed(featuresEnum.socket)) return;
    if (isins && isins.length)
      socket.emit(
        WebSocketEvents.joinRooms,
        isins.map((isin) => rooms.stock(isin))
      );
    return () => {
      if (socket) {
        if (isins)
          socket.emit(
            WebSocketEvents.leaveRooms,
            isins.map((isin) => rooms.stock(isin))
          );
      }
    };
  }, [socket, isins]);
  return (
    <Ctx.Provider
      value={{
        sub,
        unsub,
        clear,
        setIsins,
      }}
    >
      {children}
    </Ctx.Provider>
  );
};
export default ContextProvider;
