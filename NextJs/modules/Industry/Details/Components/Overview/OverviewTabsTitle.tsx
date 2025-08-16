import { navigateToStockScreener } from 'config/routes';
import { Filter } from 'iconsax-react';
import styles from 'public/styles/app/industry/details/overview-tabs-title.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';
const OverviewTabsTitle = ({
  groupId,
  columnId,
  navigate,
}: {
  navigate?: any;
  groupId?: number | undefined;
  columnId?: number | null;
}) => {
  const { t } = useTranslation();
  const { name, filters } = useContext(IndustryDetailsContext) ?? {};
  return (
    <div className={styles.titleHeader}>
      <h2 className={styles['title']}>
        <span>{name}</span>
      </h2>
      <Button
        variant="link"
        onClick={() => {
          const target = '_self';
          window.open(
            navigate ??
              navigateToStockScreener({
                filters: filters,
                groupId: groupId,
                sort: columnId ? { type: 'desc', id: columnId } : undefined,
              }),
            target
          );
        }}
        className={styles['navigate_screener']}
      >
        <span>{t('watch')}</span>
        <Filter size={12} color="var(--blue)" />
      </Button>
    </div>
  );
};

export default OverviewTabsTitle;
