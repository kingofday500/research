import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { Filter } from 'iconsax-react';
import FilterItems from 'modules/Shared/Components/FilterItems2';
import SearchInput from 'modules/Shared/Components/SearchInput';
import { useFiltering2 } from 'modules/Shared/Hooks/useFiltering2';
import useHandleQSByFilters2 from 'modules/Shared/Hooks/useHandleQSByFilters2';
import { PublisherTypeText } from 'modules/Shared/Models';
import { FilterTypeEnum, TFilter } from 'modules/Shared/Models/Screener2';
import MainContext from '../../../Contexts/MainContext';
import FiltersContext from '../../../Contexts/FiltersContext';
// import {
//   Instrument_Fund_Type,
//   Market_Capital_Size,
//   Type_Category_Id,
// } from 'modules/Tools/MarketMap/model';
import styles from 'public/styles/app/option/market-map/filters-modal/index.module.scss';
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
import MyFilters from './MyFilters';
interface IFilterProps {
  filters: TFilter[];
  setFilters: Dispatch<SetStateAction<TFilter[]>>;
  back: () => void;
  openSaveFiltersModal: () => void;
}
const Filters = ({ back, openSaveFiltersModal }: IFilterProps) => {
  const { t } = useTranslation();
  const { error } = useToast();
  const {
    //mode,
    filtersInfo,
    // setColumns,
    // heatMap,
    items,
    filters: confirmedFilters,
    setFilters: setConfirmedFilters,
    heatMap: { sizeOptions, updateSizeOptions },
  } = useContext(MainContext);
  const [filters, setFilters] = useState(confirmedFilters);
  const { selectUserStrategy } = useContext(FiltersContext);
  const { clearQS, setQS } = useHandleQSByFilters2();
  const getCount = useFiltering2({
    filtersInfo,
    recordIdProp: 'instrumentIsin',
  });
  const [searchText, setSearchText] = useState('');
  const checkError = useCallback(() => {
    let errorMessage = '';
    for (const f of filters) {
      if (f.value === null) continue;
      const v = JSON.parse(f.value);
      switch (f.type) {
        case FilterTypeEnum.NumberRange:
          if (v[0] && v[1] && parseFloat(v[0]) > parseFloat(v[1]))
            errorMessage = t('pleaseCorrectXFilter', { filter: f.title });
          break;
        case FilterTypeEnum.DateRange:
          const from = v[0] ? new Date(v[0]).getTime() : null;
          const to = v[1] ? new Date(v[1]).getTime() : null;
          const nowDt = new Date();
          nowDt.setHours(23);
          nowDt.setMinutes(59);
          const now = nowDt.getTime();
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
    setFilters([]);
    setConfirmedFilters([]);
    selectUserStrategy(null);
    updateSizeOptions(
      sizeOptions.map((x) => ({
        ...x,
        disabled: false,
      }))
    );
    clearQS();
  }, []);
  const onRemoveFilter = useCallback((id?: number) => {
    setFilters((s) => [...s.filter((x) => x.filterInfoId !== id)]);
    updateSizeOptions(
      sizeOptions.map((x) => ({
        ...x,
        disabled: false,
      }))
    );
    selectUserStrategy(null);
    clearQS();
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
    let typeCategorySizeOptionMustBeDisabled = false;
    //const typeFilter = filters.find((x) => x.id === Type_Category_Id);
    // if (typeFilter && typeFilter.value) {
    //   const values = JSON.parse(typeFilter.value) as string[];
    //   if (values.some((x) => x !== Instrument_Fund_Type)) {
    //     typeCategorySizeOptionMustBeDisabled = true;
    //   }
    // }
    if (typeCategorySizeOptionMustBeDisabled) {
      // updateSizeOptions(
      //   sizeOptions.map((x) =>
      //     x.key === Market_Capital_Size
      //       ? {
      //           ...x,
      //           disabled: true,
      //         }
      //       : x
      //   )
      // );
    } else {
      updateSizeOptions(
        sizeOptions.map((x) => ({
          ...x,
          disabled: false,
        }))
      );
    }
    setConfirmedFilters(filters);
    setQS(filters.map((x) => ({ ...x, filterInfoId: x.filterInfoId })));
    selectUserStrategy(null);
    back();
  }, [filters]);
  const count = useMemo(() => {
    const filteredData = getCount({ records: items, filters:filters.map((x) => ({ ...x, filterInfoId: x.filterInfoId })) });
    return {
      all: filteredData.length,
      stock: filteredData.filter(
        (x) => x.type === PublisherTypeText.Instrument
      ).length,
      fund: filteredData.filter((x) => x.type === PublisherTypeText.Funds)
        .length
    };
  }, [filters]);
  // useEffect(() => {
  //   setColumns((cols) =>
  //     cols.map((c) => {
  //       if (
  //         mode === ModesEnum.heatmap &&
  //         heatMap.size?.key === Market_Capital_Size &&
  //         c.id === Type_Category_Id
  //       ) {
  //         return {
  //           ...c,
  //           data: c.data.map((opt: any) => ({
  //             ...opt,
  //             Disabled: opt.Key !== Instrument_Fund_Type,
  //           })),
  //         };
  //       } else if (c.id === Type_Category_Id) {
  //         return {
  //           ...c,
  //           data: c.data.map((opt: any) => ({
  //             ...opt,
  //             Disabled: false,
  //           })),
  //         };
  //       }
  //       return c;
  //     })
  //   );
  // }, []);
  return (
    <Modal
      titleIcon={<Filter size={20} />}
      title={t('advancedFilters')}
      fullscreen={detectingIsMobile()}
      id={styles.screenerFilters}
      open={true}
      onClose={back}
      data-testid="filters-modal"
    >
      <div id={styles.filterSections}>
        <MyFilters
          filters={filters}
          back={back}
          onRemoveFilter={onRemoveFilter}
          openSaveFiltersModal={openSaveFiltersModal}
          setQS={setQS}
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
            filters={filters}
            setFilters={setFilters}
            searchText={searchText}
            filtersInfo={filtersInfo}
          />
        </div>
      </div>
      <Actions count={count} onRemoveAll={onRemoveAll} onConfirm={onConfirm} />
    </Modal>
  );
};
export default Filters;
