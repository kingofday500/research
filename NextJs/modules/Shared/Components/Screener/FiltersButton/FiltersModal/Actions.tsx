import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/filters-modal/actions.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
const Actions = ({
  count,
  onRemoveAll,
  onConfirm,
}: {
  count: number;
  onRemoveAll: () => void;
  onConfirm: () => Promise<void>;
}) => {
  const { t } = useTranslation();
  return (
    <div id={styles.filterActions}>
      <span className={mergeClass(styles.count, "only-desktop")}>
        <span>{t('count')}:</span>
        <strong data-testid="records-count">{count}</strong>
      </span>
      <div className={styles.btnGroup}>
        <Button
          size='medium'
          mobilSize='large'
          onClick={onRemoveAll}
          variant="secondary"
          danger
          className={styles.removeBtn}
        >
          <span className='only-mobile'>{t('removeAll')}</span>
          <span className='only-desktop'>{t('removeAllFilters')}</span>

        </Button>
        <Button
          onClick={onConfirm}
          variant="solid"
          data-testid="btn-confirm-filters"
          size='medium'
          mobilSize='large'
          className={styles.btnConfirm}
        >
          {t('confirmFilters')}
          <strong className='only-mobile' data-testid="records-count">({count})</strong>
        </Button>
      </div>
    </div>
  );
};
export default Actions;
