import { createContext } from 'react';
import { EtfBaseInfoResponse } from '../Models';
const ctx = createContext<EtfBaseInfoResponse | null>(null);
export default ctx;
