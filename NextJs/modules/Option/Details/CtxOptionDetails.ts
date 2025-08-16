import { createContext } from 'react';
import TOptionBaseInfoResponse from './Models';
const CtxOptionDetails = createContext<TOptionBaseInfoResponse | null>(null);
export default CtxOptionDetails;
