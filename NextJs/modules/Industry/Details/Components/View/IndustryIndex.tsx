import { convertStringToCandle } from 'helpers/utils/convertCandle';
import { thousondSeparator } from 'helpers/utils/string';
import AreaChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/AreaChartPositiveAndNegativeValue';
import CandleChart from 'modules/Shared/Components/Charts/CandleChart';
import AreaChartIcon from 'modules/Shared/Components/Icons/AreaChartIcon';
import CandleChartIcon from 'modules/Shared/Components/Icons/CandleChartIcon';
import ChevronDownIcon from 'modules/Shared/Components/Icons/ChevronDownIcon';
import ChevronUpIcon from 'modules/Shared/Components/Icons/ChevronUpIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import styles from 'public/styles/app/shared/oneGlance.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';

type CandleAndAreaChartsProps = {
  closingPrice: number | undefined;
  todayLastPrice: string[];
  highestPrice: number | undefined;
  lowestPrice: number | undefined;
};

const IndustryIndex = ({
  closingPrice,
  todayLastPrice,
  highestPrice,
  lowestPrice,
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
  let lastIndex = 0;
  let changePrice = 0;
  let changePercent = 0;
  let bourseFirstItem: any = todayLastPrice?.find((x: any) => x[1] !== null);
  let bourseLastItem: any = todayLastPrice?.[todayLastPrice?.length - 1];
  if (bourseFirstItem?.[1] && bourseLastItem?.[1]) {
    changePrice = bourseLastItem[1] - bourseFirstItem[1];
    changePercent = (100 * changePrice) / bourseFirstItem[1];
    lastIndex = bourseLastItem[1];
  }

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
          id="area-price-today"
          chartData={positiveAndNegativeValueChartData}
        />
      )}
      <div className={styles['prices-container']}>
        <div className={styles.price}>
          <div className={styles.numberWrapper}>
            <div className={styles.numberWrapper}>
              <span> {t('industryIndex')}</span>
              <span>{thousondSeparator(lastIndex)}</span>
            </div>

            <RedGreenText value={changePercent}>
              <ManageNumber
                type='number'
                value={changePercent}
                option={{
                  suffix: '%',
                }}
              />
              {changePercent > 0 ? (
                <ChevronUpIcon color="var(--green)" size={15} />
              ) : (
                <ChevronDownIcon color="var(--red)" size={15} />
              )}
            </RedGreenText>
            <RedGreenText value={changePrice}>
              <ManageNumber
                type='number'
                value={changePrice}
              // option={{
              //   prefix: '+',
              // }}
              />
            </RedGreenText>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustryIndex;
