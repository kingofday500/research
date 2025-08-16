import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { Dispatch, SetStateAction } from 'react';
import { BestLimitTotal, TBestLimitItem } from '.';

export type LiveDataProp =
  | 'lastPrice'
  | 'lastPriceChangePercent'
  | 'closePrice'
  | 'closePriceChangePercent'
  | 'tradesNumber'
  | 'tradesQuantity'
  | 'totalTradeValue'
  | 'bestLimits'
  | 'bestLimitIntegration'
  | 'industryIndex'
  | 'bl' //BubbleLiveData
  | 'sns' //SellNavPerShare
  | 'snsdt'; //SellNavPerShareDateTime

export type TSymbolDispatcher = Dispatch<SetStateAction<any>>;
export type TBestLimitDispatcher = Dispatch<
  SetStateAction<TBestLimitItem[] | null | undefined>
>;
export type TBestLimitIntegrationDispatcher = Dispatch<
  SetStateAction<BestLimitTotal | null | undefined>
>;

export type LiveDataDispatcher =
  | TSymbolDispatcher
  | TBestLimitDispatcher
  | TBestLimitIntegrationDispatcher;

export type SymbolLiveDataContextModel = {
  clear: () => void;
  sub: ({
    event,
    id,
    prop,
    updater,
  }: {
    event: WebSocketEvents;
    id: string;
    prop: LiveDataProp;
    updater: LiveDataDispatcher;
  }) => void;
  unsub: ({
    event,
    id,
    prop,
  }: {
    event: WebSocketEvents;
    id: string;
    prop: LiveDataProp;
  }) => void;
  setIsins: Dispatch<SetStateAction<string[] | undefined>>;
};
