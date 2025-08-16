import { mergeClass } from 'helpers/utils/string';
import { TOverViewOption } from 'modules/MarketOverview/models';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { Spinner } from 'react-kod';
import BestInMarketSection from './BestInMarketSection';
import OptionSymbolePositiveNegative from 'modules/MarketOverview/Components/Option/Components/OptionNegativePositive';

const OptionTab = ({
  data,
  loading,
}: {
  data: TOverViewOption;
  loading: boolean;
}) => {
  return loading ? (
    <div className={mergeClass('center', styles['wrapper-Loading'])}>
      <Spinner />
    </div>
  ) : (
    <>
      <div id="option_tab" className={styles.optionTab}>
        <BestInMarketSection />
        <OptionSymbolePositiveNegative chartId="negative-positive-symbol-chart" />
      </div>
    </>
  );
};

export default OptionTab;
