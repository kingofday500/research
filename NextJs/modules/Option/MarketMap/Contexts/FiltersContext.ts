import { TStrategy } from 'modules/Shared/Models/Screener2';
import { createContext, Dispatch, SetStateAction } from 'react';
interface IFiltersContext {
  loadingUserData: boolean;
  userStrategies: TStrategy[];
  selectUserStrategy: Dispatch<SetStateAction<TStrategy | null>>;
  selectedStrategy: TStrategy | null;
}
const FiltersContext = createContext<IFiltersContext>({
  loadingUserData: false,
  selectedStrategy: null,
  selectUserStrategy: () => {},
  userStrategies: [],
});
export default FiltersContext;
