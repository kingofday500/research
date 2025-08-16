import nullValueChecker from 'helpers/utils/nullValueChecker';
import { mergeClass } from 'helpers/utils/string';
import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import {
  FilterTypeEnum,
  ScreenerTypeEnum,
  StrategyTypeEnum,
  TPreDefinedValue,
  TTopFilter,
} from 'modules/Shared/Models/Screener';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/screener/top-filter.module.scss';
import { startTransition, useContext, useEffect, useState } from 'react';
import { TabButtons } from 'react-kod';
const TopFilter = ({
  data,
  defaultValue,
}: {
  data: TTopFilter;
  defaultValue: string | null;
}) => {
  const { query } = useRouter();
  const [items, steItems] = useState(data.data);
  const [activeFilter, setActiveFilter] = useState(defaultValue ?? undefined);
  const { auth, setAuthModalInfo } = useContext(SharedContext);
  const {
    columns,
    executeTopFilters,
    toggleToShowEtf,
    clearTopFilter,
    updateTopFilters,
    type,
  } = useContext(ScreenerContext);
  const onSelect = (key: string) => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    setActiveFilter((prevKey) => {
      if (key !== prevKey) {
        startTransition(() => {
          let filter = data?.data[parseInt(key)];
          const newFilters =
            filter?.preDefinedValues.map((x) => {
              let relatedInfo = columns.find((col) => col.id === x.columnId);
              return {
                filterType: relatedInfo?.filterType,
                disabledFilters: relatedInfo?.disabledFilters,
                data: relatedInfo?.data,
                title: relatedInfo?.title ?? '',
                viewType: relatedInfo?.filterType ?? FilterTypeEnum.None,
                strategyType: StrategyTypeEnum.none,
                ...x,
              } as TPreDefinedValue;
            }) ?? [];
          toggleToShowEtf?.current?.(true);
          executeTopFilters(newFilters);
        });
        return key;
      } else {
        startTransition(() => {
          executeTopFilters([]);
        });
        return undefined;
      }
    });
  };
  useEffect(() => {
    if (clearTopFilter) {
      clearTopFilter.current = () => setActiveFilter(undefined);
    }
    if (updateTopFilters) {
      updateTopFilters.current = (items) => steItems(items);
    }
  }, []);
  return (
    <TabButtons
      className={mergeClass(
        styles.topFilter,
        'horizontal-scroll-bar',
        'hide-scroll-bar'
      )}
      tabs={items.map((x, idx) => ({
        key: idx.toString(),
        text: `${x.label} 
        (${type === ScreenerTypeEnum.stockScreener
            ? (query.includeStoppedForbidden === 'true' ? nullValueChecker(x.count) : nullValueChecker(x.isOkToTradeCount))
            : query.includeEtf === 'false' ? nullValueChecker(x.mutualCount) : nullValueChecker(x.count)})`,
        'data-testid': `top-filter-${idx}`,
      }))}
      activeKey={activeFilter}
      onChange={onSelect}
    />
  );
};
export default TopFilter;
