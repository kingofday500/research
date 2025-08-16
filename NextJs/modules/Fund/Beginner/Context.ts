import { createContext } from 'react';
import StrategiesResponse from './models';
const ctx = createContext<StrategiesResponse | null>(null);
export default ctx;
