import { Dispatch, SetStateAction, createContext } from 'react';
import { TColumn, TGroup } from 'modules/Shared/Models/Screener';
export const ScreenerContext = createContext<{
  recordIdProp: string;
  columns: TColumn[];
  groups: TGroup[];
  setGroups: Dispatch<SetStateAction<TGroup[]>>;
  bookmarksApiAddress?: string;
  columnGroupApiAddress?: string;
  hasAgahRowGroup?: boolean;
  ignoreSecondTextInSearch?: boolean;
}>({
  recordIdProp: '',
  columns: [],
  groups: [],
  setGroups: () => [],
});
