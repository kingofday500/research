import { createContext } from 'react';
import { MutualLeverageBaseInfoResponse } from '../Shared/Models';
const ctx = createContext<MutualLeverageBaseInfoResponse | null>(null);
export default ctx;
