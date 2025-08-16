import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { Filter } from 'iconsax-react';
import FilterItems from 'modules/Shared/Components/FilterItems';
import SearchInput from 'modules/Shared/Components/SearchInput';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import {
  FilterTypeEnum,
  StrategyTypeEnum,
  TCategory,
  TPreDefinedValue,
} from 'modules/Shared/Models/Screener';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/screener/filters-modal/index.module.scss';
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, useToast } from 'react-kod';
import Actions from './Actions';
import Categories from './Categories';
import MyFilters from './MyFilters';
interface IFilterProps {
  filters: TPreDefinedValue[];
  setFilters: Dispatch<SetStateAction<TPreDefinedValue[]>>;
  back: (e?: any) => void;
  openSaveFiltersModal: () => void;
}
const Filters = ({
  filters,
  setFilters,
  back,
  openSaveFiltersModal,
}: IFilterProps) => {
  const { t } = useTranslation();
  const { error } = useToast();
  const router = useRouter();
  const { categories, columns, getCount, executeFilters } =
    useContext(ScreenerContext);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, selectCategory] = useState<TCategory | null>(
    categories[0]
  );
  const checkError = useCallback(() => {
    let errorMessage = '';
    for (let f of filters) {
      if (f.value === null) continue;
      let v = JSON.parse(f.value);
      switch (f.filterType) {
        case FilterTypeEnum.NumberRange:
          if (v[0] && v[1] && parseFloat(v[0]) > parseFloat(v[1]))
            errorMessage = t('pleaseCorrectXFilter', { filter: f.title });
          break;
        case FilterTypeEnum.DateRange:
          let from = v[0] ? new Date(v[0]).getTime() : null;
          let to = v[1] ? new Date(v[1]).getTime() : null;
          let nowDt = new Date();
          nowDt.setHours(23);
          nowDt.setMinutes(59);
          let now = nowDt.getTime();
          if (from && from > now) {
            errorMessage = t('maxPossibleDateIsNow', { filter: f.title });
          } else if (to && to > now) {
            errorMessage = t('maxPossibleDateIsNow', { filter: f.title });
          } else if (from && to && from > to) {
            errorMessage = t('pleaseCorrectXFilter', { filter: f.title });
          }
          break;
        case FilterTypeEnum.SingleSelectNumberRange:
          if (v[1][0] && v[1][1] && parseFloat(v[1][0]) > parseFloat(v[1][1]))
            errorMessage = t('pleaseCorrectXFilter', { filter: f.title });
          break;
        default:
          break;
      }
    }
    return errorMessage;
  }, [filters]);
  const onRemoveAll = useCallback(() => {
    executeFilters([]);
    setFilters([]);
  }, []);
  const onRemoveFilter = useCallback((id: any) => {
    setFilters((s) => [...s.filter((x) => x.columnId !== id)]);
  }, []);
  const onConfirm = useCallback(async () => {
    const errorMessage = checkError();
    if (errorMessage) {
      error({
        title: errorMessage,
        message: t('otherwiseFilterBeIgnored'),
      });
      return;
    }
    if (router.query.strategy) {
      delete router.query.strategy;
      router.replace(
        {
          query: {
            ...router.query,
          },
        },
        undefined,
        { shallow: true }
      );
    }
    executeFilters(
      filters.map((x) => ({ ...x, strategyType: StrategyTypeEnum.none }))
    );
    onBack();
  }, [filters]);
  const count = useMemo(() => getCount(filters), [filters]);
  const onBack = () => {
    back();
  };
  return (
    <Modal
      titleIcon={<Filter size={20} />}
      title={t('advancedFilters')}
      fullscreen={detectingIsMobile()}
      id={styles.screenerFilters}
      open={true}
      onClose={onBack}
    >
      <div id={styles.filterSections}>
        <MyFilters
          filters={filters}
          back={onBack}
          onRemoveFilter={onRemoveFilter}
          openSaveFiltersModal={openSaveFiltersModal}
        />
        <div id={styles.filtersWrapper}>
          <SearchInput
            placeholder={t('filtersSearch')}
            onChange={(txt) => setSearchText(txt)}
            value={searchText}
            className={styles.searchInput}
          />
          <FilterItems
            modalId="filter-items"
            selectCategory={selectCategory}
            filters={filters}
            setFilters={setFilters}
            searchText={searchText}
            columns={columns}
            categories={categories}
          />
        </div>
        <Categories
          selectedCategory={selectedCategory}
          setCategory={selectCategory}
          data={categories}
          setSearchText={setSearchText}
        />
      </div>
      <Actions count={count} onRemoveAll={onRemoveAll} onConfirm={onConfirm} />
    </Modal>
  );
};
export default Filters;
