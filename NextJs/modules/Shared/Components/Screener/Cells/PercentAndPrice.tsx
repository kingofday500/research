import isNan from 'helpers/utils/isNan';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/cells/price-percent.module.scss';
import { useTranslation } from 'react-i18next';
import ManageNumber from '../../ManageNumber';
interface IPercentAndPrice {
  value: any;
  price: any;
  color?: 'red' | 'green';
  unit?: string
  [key: string]: any;
}
const PercentAndPrice = ({
  value,
  price,
  color,
  unit,
  ...rest
}: IPercentAndPrice) => {
  const { t } = useTranslation()

  return (
    <span
      className={mergeClass(styles.pricePercentCell, 'text-center')}
      {...rest}
    >
      <span
        className={`percent  ${color ? color : value ? (value > 0 ? 'green' : value == 0 ? '' : 'red') : ''} ltr`}
      >
        {thousondSeparator(value, { suffix: '%' })}
      </span>
      {!isNan(price) && (
        <>
          {/* <span className="ltr price">
            ({formatNumber(price, { prefix: '' })})
          </span> */}
          (
          <ManageNumber
            type='bigNum'
            tooltipPrefix={t("baseCurrency")} value={price} option={{ prefix: unit }} />
          )
        </>
      )}
    </span>
  );
};
export default PercentAndPrice;
