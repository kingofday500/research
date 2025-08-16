import styles from 'public/styles/app/shared/box-item.module.scss';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  value: any;
  extraData?: ReactNode;
  title: string;
  icon: ReactNode;
}
const BoxItem = ({ value, extraData, title, icon }: Props) => {
  const { t } = useTranslation();
  return (
    <div
      className={
        styles['box-item-wrapper']
      }
    >
      <div className={styles['box-item-container']}>
        <span className={styles['icn']}>{icon}</span>
        <span className={styles['title bold']}>
          <div>{title}</div>
          <div className={styles.wrapper_box_data}>
            {value ? (
              title === t('lastSharingAnnaulProfit') ? (
                <span className={styles['box-data']}>{value}</span>
              ) : (
                <span className={styles['box-data']}>{value}</span>
              )
            ) : (
              ''
            )}
            {extraData}
          </div>
        </span>
      </div>
    </div>
  );
};
export default BoxItem;
