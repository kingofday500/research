import { ContextModel } from 'modules/Fund/Compare/Models';
import { createContext } from 'react';
const ctx = createContext<ContextModel | null>(null);
export default ctx;
