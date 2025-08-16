import OptionTradingInfo from './TradingInfo';
import useClientRenderingOption from '../Hooks/useClientRenderingOption';
import OptionFurtherInfo from './FurtherInfo';
import { Spinner } from 'react-kod';
import styles from 'public/styles/app/option/details/index.module.scss';
const ClientRenderingOption = ({
  instrumentIsin,
}: {
  instrumentIsin: string;
}) => {
  const { refTargetElement, data, loading } =
    useClientRenderingOption(instrumentIsin);

  return (
    <div ref={refTargetElement}>
      {loading ? (
        <Spinner />
      ) : (
        <div className={styles.additionalData}>
          <OptionTradingInfo
            instrumentIsin={instrumentIsin}
            tradingData={data?.tradingInfo}
          />
          <OptionFurtherInfo furtherData={data?.furtherInfo!} />
        </div>
      )}
    </div>
  );
};

export default ClientRenderingOption;
