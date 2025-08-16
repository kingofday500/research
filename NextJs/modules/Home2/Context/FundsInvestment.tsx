import { TFormattedFundsInvestment } from '../Models';
import { createContext } from 'react';
export const FundsInvestmentContext = createContext<{
  data: TFormattedFundsInvestment | null;
  loading: boolean;
}>({
  data: null,
  loading: true,
});
