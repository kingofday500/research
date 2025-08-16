import { thousondSeparator } from 'helpers/utils/string';
import { TradingInfo } from 'modules/Option/Details/Models';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import styles from 'public/styles/app/option/details/index.module.scss';

const OptionSecondListMoreData = ({
  tradingData,
}: {
  tradingData: TradingInfo | undefined;
}) => {
  const secondCol = [
    {
      label: 'firstMargin',
      value: (
        <ManageNumber
          type='bigNum'
          className={styles.lastPrice}
          value={tradingData?.firstMargin!}
        />
      ),
    },
    {
      label: 'bepDistance',
      value: (
        <div className={styles.lastPrice}>
          <RedGreenText value={tradingData?.bepDistancePercent!}>
            (
            {thousondSeparator(tradingData?.bepDistancePercent, {
              suffix: '%',
            })}
            )
          </RedGreenText>
          <ManageNumber
            type='number'
            className={styles.lastPrice}
            value={tradingData?.bepDistance}
          />
        </div>
      ),
    },
    {
      label: 'monthlyValueAverage',
      value: (
        <ManageNumber
          type='bigNum'
          className={styles.lastPrice}
          value={tradingData?.averageValueMonthly}
        />
      ),
    },
    {
      label: 'monthlyVolumeAverage',
      value: (
        <ManageNumber
          type='bigNum'
          className={styles.lastPrice}
          value={tradingData?.averageQuantityMonthly}
        />
      ),
    },
    {
      label: 'realBuyPower',
      value: (
        <ManageNumber
          type='bigNum'
          className={styles.lastPrice}
          value={tradingData?.customerPower}
        />
      ),
    },
  ];
  return <ListMoreInfo hasheight list={secondCol} />;
};
export default OptionSecondListMoreData;
