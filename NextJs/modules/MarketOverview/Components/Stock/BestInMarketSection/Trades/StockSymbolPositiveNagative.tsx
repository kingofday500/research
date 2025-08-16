import { apiMaskAddresses } from 'config/api/addresses';
import NegativePositiveSymbols from 'modules/MarketOverview/Components/Shared/NegativePositiveSymbols';
import useNegativePositiveSymbol from 'modules/MarketOverview/Hooks/useNegativePositiveSymbol';

const StockSymbolePositiveNegative = ({ chartId }: { chartId: string} ) => {
  const { refTargetElement, data } = useNegativePositiveSymbol(apiMaskAddresses.marketSymbolPositiveNegativeCounts);
  return (
    <div ref={refTargetElement}>
      <NegativePositiveSymbols data={data} chartId={chartId} />
    </div>
  );
};

export default StockSymbolePositiveNegative;
