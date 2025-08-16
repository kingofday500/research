import { convertToDateTime, toPersianDate } from 'helpers/utils/date';
import styles from 'public/styles/app/shared/cells/date-offset.module.scss';
import { useTranslation } from 'react-i18next';
import { mergeClass } from 'helpers/utils/string';
interface IDateOffsetCell {
  date: string;
  id?: string;
  className?: string;
  [key: string]: any;
}
const DateOffsetCell = ({ date, id, className, ...rest }: IDateOffsetCell) => {
  const { t } = useTranslation();
  if (!date) return <span {...rest}>-</span>;
  const dt = convertToDateTime(date);
  const lifeTime = Math.floor(
    (new Date().getTime() - (dt?.getTime() ?? 0)) / (30 * 24 * 3600 * 1000)
  );
  return (
    <div className={mergeClass(styles.dateOffsetCell, className)} {...rest}>
      <label>{toPersianDate(dt)}</label>
      <span className={styles.lifeTime}>
        {lifeTime > 11
          ? `${Math.floor(lifeTime / 12)} ${t('year')}`
          : `${lifeTime} ${t('month')}`}
      </span>
    </div>
  );
};
export default DateOffsetCell;
