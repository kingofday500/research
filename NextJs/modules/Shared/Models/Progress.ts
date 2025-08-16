import { ReactNode } from 'react';
export interface IProgressItem {
  className?: string;
  percent: number;
  title?: string;
  customTooltip?: ReactNode;
  disableTooltip?: boolean;
  color?: string;
}
