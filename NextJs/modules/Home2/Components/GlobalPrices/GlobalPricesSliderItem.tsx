import { checkIfToday } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import styles from 'public/styles/app/home2/global-prices.module.scss';
import { useTranslation } from 'react-i18next';
import { Card } from 'react-kod';
type SliderCardItem = {
  icon: string;
  nameFa: string;
  symbol: string;
  closingPrice: number;
  dateTime: string;
  priceChange: number;
  priceChangePercent: number;
};
const GlobalPricesSliderItem = ({
  data,
  baseCurrency,
}: {
  data: SliderCardItem;
  baseCurrency: string;
}) => {
  const { t } = useTranslation();

  return (
    <Card className={styles.gp_card}>
      <div className={styles.global_prices_card}>
        <div className={styles.gp_right}>
          <CustomImage
            avatar
            alt={data.nameFa}
            src={data.icon}
            // priority
            // loading='eager'
            width={36}
            height={36}
          />
          <div className={styles.gp_price}>
            <div className={styles.gp_name}>
              <div>{data.nameFa}</div>
              {data.symbol && `(${data.symbol.toUpperCase()})`}
            </div>
            <div className={styles.gp_date}>
              {checkIfToday(data.dateTime, { showExtraDate: true })}
            </div>
          </div>
        </div>
        <div className={styles.gp_left}>
          <div>
            {thousondSeparator(data.closingPrice)}{' '}
            <span className={styles.currency}>{t(baseCurrency)}</span>
          </div>
          <div className={styles.gp_changes}>
            <RedGreenText value={data.priceChange}>
              {thousondSeparator(data.priceChange)}
            </RedGreenText>
            <RedGreenText value={data.priceChangePercent}>
              {data.priceChangePercent > 0 ? (
                <span>
                  (
                  {thousondSeparator(data.priceChangePercent, {
                    prefix: '+',
                    suffix: '%',
                  })}
                  )
                </span>
              ) : (
                <span>
                  ({thousondSeparator(data.priceChangePercent, { suffix: '%' })}
                  )
                </span>
              )}
            </RedGreenText>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default GlobalPricesSliderItem;
