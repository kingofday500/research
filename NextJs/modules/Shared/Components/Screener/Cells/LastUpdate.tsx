import { toPersianDate } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/cells/last-update-date.module.scss';

interface ILastUpdateDate {
  engDate: string | null;
  dateTime?: string;
  dateTimePrefix?: string|null;
  [key: string]: any;
}
const LastUpdate = ({
  engDate,
  dateTime,
  dateTimePrefix,
  ...rest
}: ILastUpdateDate) => {
  if (engDate === null) return <span>-</span>;
  const date = new Date(engDate);
  const pDate = toPersianDate(engDate);
  let dateTimeValue = '';
  const today = new Date();
  if (!!dateTime) {
    const etfDate = new Date(dateTime);
    dateTimeValue = `${toPersianDate(etfDate)} | ${etfDate.getHours()}:${etfDate.getMinutes()}`;
  }
  return (
    <div className={mergeClass(styles.lastUpdateDate)} {...rest}>
      <span
        className={today.getTime() - date.getTime() > 172800000 ? 'red' : ''}
      >
        {pDate}
      </span>
      {!!dateTimeValue && (
        <span className={styles.dateTime}>
          {dateTimePrefix}: {dateTimeValue}
        </span>
      )}
    </div>
  );
};
export default LastUpdate;
