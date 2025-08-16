import { createContext } from 'react';
import { MutualBaseInfoResponse } from '../Models';
const ctx = createContext<MutualBaseInfoResponse | null>(null);
export default ctx;
