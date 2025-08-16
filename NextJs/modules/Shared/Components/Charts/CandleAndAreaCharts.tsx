import { convertStringToCandle } from 'helpers/utils/convertCandle';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { ArrowDown2, ArrowUp2 } from 'iconsax-react';
import styles from 'public/styles/app/shared/oneGlance.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import AreaChartIcon from '../Icons/AreaChartIcon';
import CandleChartIcon from '../Icons/CandleChartIcon';
import AreaChartPositiveAndNegativeValue from './AreaChartPositiveAndNegativeValue';
import CandleChart from './CandleChart';

type CandleAndAreaChartsProps = {
  closingPrice: number | undefined;
  todayLastPrice: string[];
  highestPrice: number | undefined;
  lowestPrice: number | undefined;
  loading?: boolean;
};

const CandleAndAreaCharts = ({
  closingPrice,
  todayLastPrice,
  highestPrice,
  lowestPrice,
  loading
}: CandleAndAreaChartsProps) => {
  const { t } = useTranslation();
  const [isCandle, setIsCandle] = useState(false);
  const closingPriceYesterday = closingPrice ?? 0;
  const originalData = todayLastPrice.map((item) =>
    convertStringToCandle(item)
  );
  const positiveAndNegativeValueChartData =
    originalData.map((item) => {
      let valueChange =
        closingPriceYesterday && item.close
          ? item.close - (closingPriceYesterday ?? 0)
          : 0;
      return {
        y: closingPriceYesterday
          ? (100 * valueChange) / (closingPriceYesterday ?? 0)
          : 0,
        date: item.x,
        value: item.close,
      };
    }) ?? [];
  return (
    <div
      id="candle-and-area-charts-container"
      className={styles['candle-and-area-charts-container']}
    >
      <div className={styles.toggles}>
        <div className={styles.wrapper}>
          <Button
            variant={isCandle ? 'link' : 'solid'}
            onClick={() => setIsCandle(false)}
            ariaLabel={`${t('chart')} area spline`}
            icon={<AreaChartIcon color={isCandle ? 'var(--icon)' : 'white'} />}
          ></Button>
          <Button
            variant={isCandle ? 'solid' : 'link'}
            onClick={() => setIsCandle(true)}
            ariaLabel={`${t('chart')} candle stick`}
            icon={
              <CandleChartIcon color={isCandle ? 'white' : 'var(--icon)'} />
            }
          ></Button>
        </div>
      </div>
      {isCandle ? (
        <CandleChart
          chartData={originalData}
          closingPriceYesterday={closingPriceYesterday}
        />
      ) : (
        <AreaChartPositiveAndNegativeValue
          loading={loading}
          id="area-price-today"
          chartData={positiveAndNegativeValueChartData}
        />
      )}
      <div className={styles['prices-container']}>
        <span className={styles.price}>
          <ArrowUp2 size={14} color={'var(--text)'} />
          <span className={mergeClass(styles['price-text'], "only-desktop")}>{t('highestPrice')}</span>
          <span>{thousondSeparator(highestPrice)}</span>
        </span>
        <span className={styles.price}>
          <ArrowDown2 size={14} color={'var(--text)'} />
          <span className={mergeClass(styles['price-text'], "only-desktop")}>{t('lowestPrice')}</span>
          <span>{thousondSeparator(lowestPrice)}</span>
        </span>
      </div>
    </div>
  );
};

export default CandleAndAreaCharts;
