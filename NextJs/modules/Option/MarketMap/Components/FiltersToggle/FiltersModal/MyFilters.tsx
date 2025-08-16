import { Star1 } from 'iconsax-react';
import sharedContext from 'modules/Shared/Context';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import { TFilterValue } from 'modules/Shared/Models/Screener2';
import MainContext from 'modules/Option/MarketMap/Contexts/MainContext';
import FiltersContext from 'modules/Option/MarketMap/Contexts/FiltersContext';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/screener/filters-modal/my-filters.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Select } from 'react-kod';
import FilterTags from './FilterTags';
import { TFilter } from 'modules/Shared/Models/Screener2';
interface IMyFiltersProps {
  filters: TFilter[];
  onRemoveFilter?: (id?: number) => void;
  back: () => void;
  openSaveFiltersModal: () => void;
  setQS: (filters: TFilterValue[]) => void;
}
const MyFilters = (props: IMyFiltersProps) => {
  const { t } = useTranslation();
  const sharedCtx = useContext(sharedContext);
  const { filtersInfo, setFilters } = useContext(MainContext);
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
    setFilters(
      newStrategy.preDefinedValues
        ?.filter((x) => filtersInfo.some((f) => f.id === x.filterInfoId))
        .map((x) => {
          const filterInfo = filtersInfo.find((f) => f.id === x.filterInfoId);
          return {
            ...filterInfo!,
            ...x,
          } as any;
        }) ?? []
    );
    props.back();
  };
  const handleSave = () => {
    props.back();
    if (sharedCtx.auth) {
      setFilters(props.filters);
      props.setQS(
        props.filters.map((x) => ({
          filterInfoId: x.filterInfoId,
          value: x.value,
        }))
      );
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
          filtersInfo={filtersInfo}
          onRemoveFilter={props.onRemoveFilter}
          goToFilters={handleFilterClick}
        />
      </div>
      <Button
        className={styles.btnSave}
        variant="link"
        onClick={handleSave}
        disabled={loadingUserData}
        data-testid="btn-save-filters"
      >
        <Star1 size={18} />
        <span>{t('saveFilters')}</span>
      </Button>
    </div>
  );
};
export default MyFilters;
