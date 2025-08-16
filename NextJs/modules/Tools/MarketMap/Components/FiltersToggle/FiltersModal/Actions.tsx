import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/filters-modal/actions.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
const Actions = ({
  count,
  onRemoveAll,
  onConfirm,
}: {
  count: {
    all: number;
    stock: number;
    fund: number;
    bonds: number;
  };
  onRemoveAll: () => void;
  onConfirm: () => Promise<void>;
}) => {
  const { t } = useTranslation();
  return (
    <div id={styles.filterActions}>
      <span className={mergeClass(styles.count, 'only-desktop')}>
        {t('count')}:<strong className="all">{count.all}</strong>
        <span className="count-details">
          (
          {`${count.stock} ${t('stock')}${t('commo')} ${count.fund} ${t('fund')} ${t('and')} ${count.bonds} ${t('fixedIncomeBonds')}`}
          )
        </span>
      </span>

      <div className={styles.btnGroup}>
        <Button
          size="medium"
          mobilSize="large"
          onClick={onRemoveAll}
          variant="secondary"
          danger
          className={styles.removeBtn}
        >
          <span className="only-mobile">{t('removeAll')}</span>
          <span className="only-desktop">{t('removeAllFilters')}</span>
        </Button>
        <Button
          onClick={onConfirm}
          variant="solid"
          data-testid="btn-confirm-filters"
          size="medium"
          mobilSize="large"
          className={styles.btnConfirm}
        >
          {t('confirmFilters')}
          <strong className="only-mobile" data-testid="records-count">
            ({count.all})
          </strong>
        </Button>
      </div>
    </div>
  );
};
export default Actions;
