import { toPersianDate } from 'helpers/utils/date';
import styles from 'public/styles/app/fund/compare/activity-start-date.module.scss';
import { useTranslation } from 'react-i18next';
import { ActivityStartFundItem } from '../Models/ActivityStartFund';

const ActivityStartDateTimeLine = ({ items }: { items: ActivityStartFundItem[] }) => {
  const { t } = useTranslation();
  if (!items || !items.length) return <></>;
  return (
    <div className={styles.wrapper}>
      <div className={styles.text}>{t('activityStartDate')}</div>
      <div id="activity-start-date" className={styles['activity-start-date']}>
        {items
          .sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          )
          .map((item, idx) => (
            <div className={styles.no} key={idx} data-testid="activity-item">
              <span className={styles.name} style={{ color: item.color }} data-testid="activity-name">
                {item.name}
              </span>
              <div className={styles.dot_line}>
                <div
                  className={styles.ellipse}
                  style={{ borderColor: item.color }}
                />
                <div className={styles.rectangle} />
              </div>
              <span className={styles.date} data-testid="activity-date">
                {item.date ? toPersianDate(item.date) : '-'}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ActivityStartDateTimeLine;
