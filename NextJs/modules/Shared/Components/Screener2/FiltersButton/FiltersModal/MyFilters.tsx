import { Star1 } from 'iconsax-react';
import sharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import useScrollToElement from 'modules/Shared/Hooks/useScrollToElement';
import {
  StrategyTypeEnum,
  TFilter,
} from 'modules/Shared/Models/Screener2';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/screener/filters-modal/my-filters.module.scss';
import { MouseEvent, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Select } from 'react-kod';
import FilterTags from './FilterTags';
interface IMyFiltersProps {
  filters: TFilter[];
  onRemoveFilter?: (id?: number) => void;
  back: () => void;
  openSaveFiltersModal: () => void;
}
const MyFilters = (props: IMyFiltersProps) => {
  const { t } = useTranslation();
  const sharedCtx = useContext(sharedContext);
  const {
    filtersInfo,
    categories,
    userStrategies,
    selectedStrategy,
    executeFilters,
    executeStrategyFilters,
  } = useContext(ScreenerContext);
  const [userStrategy, setUserStrategy] = useState(
    selectedStrategy?.type === StrategyTypeEnum.user ? selectedStrategy : null
  );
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
      setUserStrategy(null);
      executeStrategyFilters(null);
      return;
    }
    let newStrategy = userStrategies.find((x) => x.id === parseInt(value));
    if (!newStrategy) return;
    setUserStrategy(newStrategy);
    executeStrategyFilters(newStrategy);
    props.back();
  };
  const handleSave = (e:MouseEvent) => {
    e.stopPropagation();
    props.back();
    if (sharedCtx.auth) {
      executeFilters(
        props.filters.map((x) => ({ ...x, strategyType: StrategyTypeEnum.none }))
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
          value={userStrategy?.id.toString()}
        >
          {userStrategies.map((x, idx) => (
            <Select.Option key={x.id} className="opt" value={x.id.toString()}>
              {x.title}
            </Select.Option>
          ))}
        </Select>
        <FilterTags
          filters={props.filters}
          filtersInfo={filtersInfo}
          categories={categories}
          onRemoveFilter={props.onRemoveFilter}
          goToFilters={handleFilterClick}
        />
      </div>
      <Button className={styles.btnSave} variant="link" onClick={handleSave}>
        <Star1 size={18} />
        <span>{t('saveFilters')}</span>
      </Button>
    </div>
  );
};
export default MyFilters;
