import { createContext } from 'react';
import { EtfLeverageBaseInfoResponse } from '../Shared/Models';
const ctx = createContext<EtfLeverageBaseInfoResponse | null>(null);
export default ctx;
