import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import {
  StockClosePriceLiveInfo,
  StockLastPriceLiveInfo,
} from 'modules/Shared/Models/WebSocket';
import TopInfoStatic from './TopInfoStatic';
import TopInfoSticky from './TopInfoSticky';

export type DataSocket = Pick<
  StockLastPriceLiveInfo,
  'lastPrice' | 'lastPriceChangePercent'
> &
  Pick<StockClosePriceLiveInfo, 'closePrice' | 'closePriceChangePercent'> & {
    tradeQuantity: number;
    totalTradeValue: number;
  };

const TopInfo = () => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      visibilityPercentage: 1,
      offset: '-10px 0px 0px 0px',
    },
    defaultStatus: true,
  });

  return (
    <>
      <TopInfoSticky isIntersecting={isIntersecting} />
      <TopInfoStatic innerRef={ref} />
    </>
  );
};

export default TopInfo;
