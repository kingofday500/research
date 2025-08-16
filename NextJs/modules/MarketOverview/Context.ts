import { createContext } from 'react';
import {
  TOverViewFunds,
  TOverViewIndustry,
  TOverViewOption,
  TOverViewStockResult,
} from './models';

export const ctxStocks = createContext<TOverViewStockResult | null>(null);
export const ctxFunds = createContext<TOverViewFunds | null>(null);
export const ctxIndustry = createContext<TOverViewIndustry | null>(null);
export const ctxOption = createContext<TOverViewOption | null>(null); 

