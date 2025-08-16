import { Filter } from 'iconsax-react';
import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import styles from 'public/styles/app/shared/screener/filters-button.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button } from 'react-kod';
import Modals from './Modals';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
const FiltersButton = ({
  forMobile,
  filtersModalIsOpen,
  toggleFiltersModal,
}: {
  forMobile: boolean;
  filtersModalIsOpen: boolean;
  toggleFiltersModal: (isOpen: boolean) => void;
}) => {
  const { filters } = useContext(ScreenerContext);
  const { auth, setAuthModalInfo } = useContext(SharedContext);
  const [saveFiltersModalIsOpen, toggleSaveFiltersModal] = useState(false);
  const { t } = useTranslation();
  const handleClick = () => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    toggleFiltersModal(true);
  };
  return (
    <>
      <Button
        variant={'solid'}
        mobileVariant="secondary"
        className={styles.filtersBtn}
        ariaLabel={t('filters')}
        onClick={handleClick}
        data-testid="btn-filter-modal"
        id="btn-filters-toggle"
      >
        <Filter size={18} />
        {t('advancedFilters')}
        {!!filters.length && (
          <span className="only-mobile"> ({filters.length})</span>
        )}
        {!!filters.length && (
          <Badge data-testid="filters-count">{filters.length}</Badge>
        )}
      </Button>
      {(saveFiltersModalIsOpen || filtersModalIsOpen) &&
      forMobile === detectingIsMobile() ? (
        <Modals
          filtersModalIsOpen={filtersModalIsOpen}
          saveFiltersModalIsOpen={saveFiltersModalIsOpen}
          toggleFiltersModal={toggleFiltersModal}
          toggleSaveFiltersModal={toggleSaveFiltersModal}
        />
      ) : null}
    </>
  );
};
export default FiltersButton;
