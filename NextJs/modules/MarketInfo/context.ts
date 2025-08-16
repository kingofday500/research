import { createContext } from 'react';
type TMarketMapContext = {
  openComingSoonModal: () => void;
};
const MarketInfoContext = createContext<TMarketMapContext>({
  openComingSoonModal: () => {},
});
export default MarketInfoContext;
