import { mergeClass } from 'helpers/utils/string';
import { Filter } from 'iconsax-react';
import SharedContext from 'modules/Shared/Context';
import { MainContext } from 'modules/Tools/MarketMap/context';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/tools/market-map/index.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button } from 'react-kod';
import { FiltersContext } from '../../context';
import useUserData from '../../Hooks/useUserData';
import { ModesEnum } from '../../model';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
const FiltersModal = dynamic(() => import('./FiltersModal'));
const SaveFiltersModal = dynamic(() => import('./SaveFiltersModal'));
const FiltersToggle = (props: {
  mode: ModesEnum;
  forMobile: boolean;
  classNameBtn?: string;
}) => {
  const {
    filters,
    columns,
    setFilters,
    isFilterModalOpen,
    toggleFilterModal,
    handleOpenFilterModalByCheckAuth,
  } = useContext(MainContext);
  const {
    loadingUserData,
    userStrategies,
    selectedStrategy,
    isSaveFiltersOpen,
    toggleSaveFiltersModal,
    selectUserStrategy,
    setUserStrategies,
  } = useUserData(columns);
  const { t } = useTranslation();
  return (
    <FiltersContext.Provider
      value={{
        loadingUserData,
        selectUserStrategy,
        selectedStrategy,
        userStrategies,
      }}
    >
      <Button
        className={mergeClass(
          styles['btn-toggle-filters'],
          [props.mode === 'bubble', styles['for-bubble']],
          [isFilterModalOpen, styles.open],
          [!!filters.length, styles.active],
          [!!props.classNameBtn, props.classNameBtn ?? '']
        )}
        variant="square"
        mobileVariant="secondary"
        onClick={handleOpenFilterModalByCheckAuth}
        id="btn-toggle-filters"
        data-testid="btn-toggle-filters-modal"
        ariaLabel={t('filters')}
      >
        <Filter
          size={18}
          className={styles.filter_icon}
          color={
            filters.length
              ? props.mode === ModesEnum.heatmap
                ? 'var(--textBtn)'
                : 'var(--text)'
              : 'var(--text)'
          }
        />
        <span className="only-mobile">{t('advancedFilters')}</span>
        {!!filters.length && <Badge>{filters.length}</Badge>}
      </Button>
      {isFilterModalOpen && props.forMobile === detectingIsMobile() ? (
        <FiltersModal
          back={() => toggleFilterModal(false)}
          filters={filters}
          openSaveFiltersModal={() => toggleSaveFiltersModal(true)}
          setFilters={setFilters}
        />
      ) : null}
      {isSaveFiltersOpen && (
        <SaveFiltersModal
          userStrategies={userStrategies}
          setUserStrategies={setUserStrategies}
          selectUserStrategy={selectUserStrategy}
          onClose={() => toggleSaveFiltersModal(false)}
        />
      )}
    </FiltersContext.Provider>
  );
};
export default FiltersToggle;
