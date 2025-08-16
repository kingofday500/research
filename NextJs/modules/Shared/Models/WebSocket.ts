import type { Server as HTTPServer } from 'http';
import { TBestLimitItem } from 'modules/Shared/Models';
import type { Socket as NetSocket } from 'net';
import type { NextApiResponse } from 'next';
import { Server as IOServer } from 'socket.io';

export interface SocketServer extends HTTPServer {
  io?: IOServer | undefined;
}
export interface SocketWithIO extends NetSocket {
  server: SocketServer;
}
export interface NextApiResponseWithSocket extends NextApiResponse {
  socket: SocketWithIO;
}
export enum WebSocketEvents {
  otcIndex = 'FaraBourseIndex',
  equalWeightIndex = 'HamVaznIndex',
  bourseIndex = 'BourseIndex',
  stockLastPrice = 'StockLastPrice',
  stockClosePrice = 'StockClosePrice',
  stockBestLimit = 'BestLimit',
  bestLimitIntegration = 'BestLimitIntegration',
  //======
  joinRoom = 'join-room',
  joinRooms = 'join-rooms',
  leaveRoom = 'leave-room',
  leaveRooms = 'leave-rooms',
}
export type HomePageData = {
  type: any;
  changePercent: number;
  changePrice: number;
  lastIndex: number;
  tradeValue: number;
};
export const rooms = {
  home: 'home',
  marketOverview: 'market-overview',
  closeAndLastPrice: 'close-last-price',
  // stockScreener: 'stock-screener',
  // fundScreener: 'fund-screener',
  // marketMap: 'market-map',
  // marketInfo: 'market-info',
  stock: (isin: string) => `stock-${isin}`,
};
export type StockLastPriceLiveInfo = {
  instrumentIsin: string;
  lastPriceChangePercent: number | null;
  lastPriceChange: number | null;
  lastPrice: number | null;
  bl?: number | null;
  sns?: number | null;
  snsdt?: string | null;
};
export type StockClosePriceLiveInfo = {
  instrumentIsin: string;
  closePriceChangePercent: number | null;
  closePriceChange: number | null;
  closePrice: number | null;
  totalTradeValue: number | null; // ارزش معاملات
  tradesNumber: number | null; // تعداد معاملات
  tradesQuantity: number | null; // حجم معاملات
};

export type TBestLimit = {
  instrumentIsin: string;
  bestLimits: TBestLimitItem[];
};
export type TBestLimitIntegration = {
  instrumentIsin: string;
  buyTotalQuantity: number;
  sellTotalQuantity: number;
};
