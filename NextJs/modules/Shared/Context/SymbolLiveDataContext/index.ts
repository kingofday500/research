import { SymbolLiveDataContextModel } from 'modules/Shared/Models';
import { createContext, Dispatch, SetStateAction } from 'react';

const SymbolLiveDataContext = createContext<SymbolLiveDataContextModel>({
  clear: () => {},
  sub: () => {},
  unsub: () => {},
  setIsins: () => {}, // Using a no-op function as default
});

export default SymbolLiveDataContext;
