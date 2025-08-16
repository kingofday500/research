import { ReactNode } from 'react';

export type ActivityStartFundItem = {
  name: ReactNode;
  date: string;
  color?: string;
};
export type DateState = {
  date: [Date | null, Date | null];
  dateRange: [Date | null, Date | null];
};
