import { createContext } from 'react';
import StockBaseInfoResponse from './Models';
const ctx = createContext<StockBaseInfoResponse | null>(null);
export default ctx;
