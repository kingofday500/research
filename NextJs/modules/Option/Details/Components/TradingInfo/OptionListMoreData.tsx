import { TradingInfo } from 'modules/Option/Details/Models';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/option/details/index.module.scss';

const OptionListMoreData = ({
  tradingData,
}: {
  tradingData: TradingInfo | undefined;
}) => {
  const firstCol = [
    {
      label: 'tradesCount',
      e2eId: 'tradesCount',
      value: (
        <ManageNumber
          type='number'
          className={styles.lastPrice}
          value={tradingData?.tradedCount}
        />
      ),
    },
    {
      label: 'tradesVolume',
      value: (
        <ManageNumber
          type='bigNum'
          className={styles.lastPrice}
          value={tradingData?.tradedQuantity}
        />
      ),
    },
    {
      info: `...`,
      label: 'conceptualTransactionsValue',
      value: (
        <ManageNumber
          type='bigNum'
          className={styles.lastPrice}
          value={tradingData?.notionalValue}
        />
      ),
    },
    {
      label: 'contractSize',
      value: (
        <ManageNumber
          type='number'
          className={styles.lastPrice}
          value={tradingData?.contractSize!}
        />
      ),
    },
    {
      label: 'requiredMargin',
      value: (
        <ManageNumber
          type='bigNum'
          className={styles.lastPrice}
          value={tradingData?.requiredMargin!}
        />
      ),
    },
  ];
  return <ListMoreInfo hasheight list={firstCol} />;
};
export default OptionListMoreData;
