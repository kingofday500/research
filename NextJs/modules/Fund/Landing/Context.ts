import { TFundLanding } from 'modules/Shared/Models/Fund';
import { createContext } from 'react';
const ctx = createContext<TFundLanding | null>(null);
export default ctx;
