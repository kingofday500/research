import { Dispatch, SetStateAction, createContext } from 'react';
import { Socket } from 'socket.io-client';
import { Theme } from '../Models';
import { Auth, AuthModal, TLastReleaseNoteSeen } from '../Models/Auth';
import { FundItem } from '../Models/Fund';
import { IndustryItem } from '../Models/Industry';
import { StockItem } from '../Models/Stock';
import { OptionItem } from '../Models/option';

const ctx = createContext<{
  auth: Auth | null;
  login: (data: Auth | null) => void;
  logout: () => Promise<void>;
  socket: Socket | null;
  theme: Theme;
  font: string;
  setTheme: () => void;
  funds: { data: FundItem[] | null; loading: boolean };
  setFundsList: Dispatch<
    SetStateAction<{
      data: FundItem[] | null;
      loading: boolean;
    }>
  >;
  stocks: { data: StockItem[] | null; loading: boolean };
  setStocksList: Dispatch<
    SetStateAction<{
      data: StockItem[] | null;
      loading: boolean;
    }>
  >;
  industry: { data: IndustryItem[] | null; loading: boolean };
  setIndustryList: Dispatch<
    SetStateAction<{
      data: IndustryItem[] | null;
      loading: boolean;
    }>
  >;
  option: { data: OptionItem[] | null; loading: boolean };
  setOptionList: Dispatch<
    SetStateAction<{
      data: OptionItem[] | null;
      loading: boolean;
    }>
  >;
  openChat: () => Promise<void>
  goftinoIsReady:boolean

  authModalInfo: AuthModal;
  setAuthModalInfo: Dispatch<SetStateAction<AuthModal>>;
  lastReleaseNote: TLastReleaseNoteSeen | null;
  setLastReleaseNote: Dispatch<SetStateAction<TLastReleaseNoteSeen | null>>;
  isSearchModalOpen: boolean;
  toggleSearchModal: Dispatch<SetStateAction<boolean>>;
  authenticating: boolean;
}>({
  auth: null,
  login: (data) => {
  },
  logout: (): Promise<void> => Promise.resolve(),
  theme: 'light',
  setTheme: () => { },
  socket: null,
  font: '',
  funds: { data: [], loading: false },
  setFundsList: () => [],
  industry: { data: [], loading: false },
  setIndustryList: () => [],
  option: { data: [], loading: false },
  setOptionList: () => [],
  stocks: { data: [], loading: false },
  setStocksList: () => [],
  authModalInfo: {
    isOpen: false,
  },
  setAuthModalInfo: () => { },
  lastReleaseNote: null,
  setLastReleaseNote: () => { },
  toggleSearchModal: () => { },
  isSearchModalOpen: false,
  authenticating: true,
  openChat: () => Promise.resolve(),
  goftinoIsReady:false
})
export default ctx;

