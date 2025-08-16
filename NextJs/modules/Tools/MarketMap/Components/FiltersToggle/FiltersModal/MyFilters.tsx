import { Star1 } from 'iconsax-react';
import sharedContext from 'modules/Shared/Context';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import { TFilterValue } from 'modules/Shared/Models/Screener';
import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import { FiltersContext, MainContext } from 'modules/Tools/MarketMap/context';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/screener/filters-modal/my-filters.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Select } from 'react-kod';
import FilterTags from './FilterTags';
interface IMyFiltersProps {
  filters: TPreDefinedValue[];
  onRemoveFilter?: (id?: number) => void;
  back: () => void;
  openSaveFiltersModal: () => void;
  setQS: (filters: TFilterValue[]) => void;
}
const MyFilters = (props: IMyFiltersProps) => {
  const { t } = useTranslation();
  const sharedCtx = useContext(sharedContext);
  const { columns, setFilters } = useContext(MainContext);
  const {
    loadingUserData,
    selectUserStrategy,
    selectedStrategy,
    userStrategies,
  } = useContext(FiltersContext);
  const router = useRouter();
  const scrollToElement = useScrollToElement();
  const handleFilterClick = (id?: number) => {
    if (id) {
      const $lbl = document.getElementById(`filter-lbl-${id}`);
      scrollToElement({
        startElement: 'filter-items',
        customTop: ($lbl?.offsetTop ?? 0) - 15,
      });
    }
  };
  const onSelectQuickStrategy = (value: string) => {
    if (value === '') {
      selectUserStrategy(null);
      setFilters([]);
      return;
    }
    const newStrategy = userStrategies.find((x) => x.id === value);
    if (!newStrategy) return;
    selectUserStrategy(newStrategy);
    setFilters(newStrategy.preDefinedValues ?? []);
    props.back();
  };
  const handleSave = () => {
    props.back();
    if (sharedCtx.auth) {
      setFilters(props.filters);
      props.setQS(props.filters);
      props.openSaveFiltersModal();
    } else {
      router.replace({
        query: { ...router.query, filter: 'open' },
      });
      sharedCtx.setAuthModalInfo({
        isOpen: true,
        onClose: () => {
          delete router.query.filter;
          router.replace({
            query: { ...router.query },
          });
        },
      });
    }
  };
  return (
    <div id={styles.myFilters}>
      <div className={styles.filtersControl} id="filters-control">
        <label>
          <Star1 size={20} />
          {t('myFilters')}
        </label>
        <Select
          placeholder={t('select')}
          id="select-quick-filter"
          onChange={onSelectQuickStrategy}
          popupTargetId="filters-control"
          value={selectedStrategy?.id.toString()}
          data-testid="saved-filters"
          optionsWrapperProps={{
            'data-testid': 'saved-filters-options',
          }}
        >
          {userStrategies.map((x) => (
            <Select.Option key={x.id} className="opt" value={x.id.toString()}>
              {x.title}
            </Select.Option>
          ))}
        </Select>
        <FilterTags
          filters={props.filters}
          columns={columns}
          onRemoveFilter={props.onRemoveFilter}
          goToFilters={handleFilterClick}
        />
      </div>
      <Button
        className={styles.btnSave}
        variant="link"
        onClick={handleSave}
        disabled={loadingUserData}
      >
        <Star1 size={18} />
        <span>{t('saveFilters')}</span>
      </Button>
    </div>
  );
};
export default MyFilters;
