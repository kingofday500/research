import { THomeContext } from '../Models';
import { createContext } from 'react';
const ctx = createContext<THomeContext | null>(null);
export default ctx;
