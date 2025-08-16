import { thousondSeparator } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/cells/red-green-suffix.module.scss';
interface IRedGreenWithSuffix {
  value: number | null;
  suffix?: string;
  [key: string]: any;
}
const RedGreenWithSuffix = ({
  value,
  suffix,
  ...rest
}: IRedGreenWithSuffix) => {
  return (
    <span className={styles.redGreenWithSuffix} {...rest}>
      {value !== null ? (
        <span>
          <span
            dir="ltr"
            className={` ${value ? (value > 0 ? 'green' : value === 0 ? '' : 'red') : ''}`}
          >
            {thousondSeparator(value)}
          </span>
          {suffix && <span>{suffix}</span>}
        </span>
      ) : (
        '-'
      )}
    </span>
  );
};
export default RedGreenWithSuffix;
