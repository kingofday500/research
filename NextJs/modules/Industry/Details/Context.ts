import { createContext } from 'react';
import { TIndustryDetailsBaseInfoResponse } from './Models';

export const IndustryDetailsContext =
  createContext<TIndustryDetailsBaseInfoResponse | null>(null);
