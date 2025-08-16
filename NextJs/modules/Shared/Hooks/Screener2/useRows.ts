import { ColDef, GridApi } from 'ag-grid-community';
import config from 'config';
import {
  ScreenerTypeEnum,
  StrategyTypeEnum,
  TColumnInfo,
  TGroup,
  TFilter,
  TStrategy,
  TFilterInfo,
} from 'modules/Shared/Models/Screener2';
import { useRouter } from 'next/router';
import { RefObject, useCallback, useMemo, useRef } from 'react';
import useGetMainCellInfo from './useGetMainCellInfo';
import { useFiltering2 } from '../useFiltering2';
interface IUseRows {
  type: ScreenerTypeEnum;
  data: any[];
  columnsInfo: TColumnInfo[];
  filtersInfo: TFilterInfo[];
  ignoreSecondTextInSearch?: boolean;
  defaultColumns: ColDef<any>[];
  rowKey: string;
  groupedByColumnName?: string;
  defaultGroup: TGroup;
  initialFilters: TFilter[];
  gridApi: RefObject<GridApi<any>>;
  strategies: TStrategy[];
  defaultActiveTopFilter: string | null;
  loadingRows?: boolean;
  setFilters: (newFilters: TFilter[]) => void;
  afterSearchTextChanged: (newSearchedText: string) => void;
}
const useRows = (props: IUseRows) => {
  const router = useRouter();
  const rowGroupCounts = useRef<{ [key: string]: number }>();
  const searchedText = useRef<string>('');
  const isWithoutGrouping = useRef(false);
  const excludeEtf = useRef(false);
  const excludeStoppedForbiddenStocks = useRef(true);
  const activeGroup = useRef(props.defaultGroup);
  const clearTopFilter = useRef<() => void>();
  const selectedStrategy = useRef<TStrategy | null>(null);
  const scrollTimeout = useRef<NodeJS.Timeout>();
  const getMainCellInfo = useGetMainCellInfo(props.columnsInfo, props.rowKey);
  const defaultStrategy = useMemo(() => {
    const qStr = router.query.strategy?.toString();
    if (qStr) {
      return props.strategies.find((x) => x.id === parseInt(qStr));
    }
    return null;
  }, []);
  const filter = useFiltering2({
    filtersInfo: props.filtersInfo,
    recordIdProp: props.rowKey,
    groupedByColumnName: props.groupedByColumnName,
  });
  const setFiltersToQS = useCallback(
    (params: {
      filters: TFilter[];
      group?: TGroup;
      strategy?: TStrategy | null;
    }) => {
      //if (!filters.length) return
      const filterParams = params.filters.map((x) => ({
        type: x.type,
        id: x.filterInfoId,
        value: x.value,
      }));
      let ids: string[] = [];
      let values: string[] = [];
      for (let obj of filterParams) {
        ids.push(obj.id.toString());
        let v = obj.value ?? '';
        switch (obj.type) {
          // case ViewType.RadioButton:
          // case ViewType.SingleSelect:
          //     break;
          default:
            v = JSON.stringify(obj.value);
            break;
        }
        values.push(v);
      }
      router.replace(
        {
          query: {
            ...router.query,
            ...(params.strategy ? { strategy: params.strategy.id } : {}),
            ...(params.group && params.group.type === 'default'
              ? {
                  groupId: params.group.id,
                }
              : {}),
            id: ids,
            value: values,
          },
        },
        undefined,
        {
          shallow: true,
        }
      );
    },
    [router.query]
  );
  const searchByText = useCallback(
    (record: any, text: string) => {
      const mainCellInfo = getMainCellInfo(record);
      if (mainCellInfo) {
        const cellText = mainCellInfo.textInParentheses
          ? `${mainCellInfo.nickName ?? mainCellInfo.value}(${
              mainCellInfo.textInParentheses
            })`
          : mainCellInfo.value;
        let searchCondition: boolean = cellText
          ? cellText?.toLowerCase().indexOf(text.toLowerCase()) > -1
          : false;
        if (
          mainCellInfo.secondText &&
          ~(mainCellInfo?.secondText ?? '')
            .toLowerCase()
            .indexOf(text.toLowerCase()) &&
          !props.ignoreSecondTextInSearch
        ) {
          searchCondition = true;
        }
        return searchCondition;
      }
      return false;
    },
    [props.loadingRows]
  );
  const initialFilter = useCallback(
    (data: any[]) => {
      const result =
        activeGroup.current.type === 'user'
          ? data.filter(
              (x) =>
                !x[props.rowKey] ||
                activeGroup.current.entityIds?.includes(x[props.rowKey])
            )
          : data;
      return result.filter((d) => {
        let id = d[props.rowKey];
        if (!id && !isWithoutGrouping.current) return true;
        const etfCondition =
          props.type === ScreenerTypeEnum.mutualScreener && excludeEtf.current
            ? !d[config.fundscreenerColumns.etf]
            : true;
        const stopForbiddenCondition =
          props.type === ScreenerTypeEnum.stockScreener &&
          excludeStoppedForbiddenStocks.current
            ? d[config.stockScreenerColumns.isOkToTrade]
            : true;
        const groupingCondition =
          props.groupedByColumnName && isWithoutGrouping.current
            ? !!d[props.rowKey] && d[props.groupedByColumnName!] === 'false'
            : true;
        if (searchedText.current) {
          return (
            searchByText(d, searchedText.current) &&
            etfCondition &&
            stopForbiddenCondition &&
            groupingCondition
          );
        }
        return etfCondition && stopForbiddenCondition && groupingCondition;
      });
    },
    [props.loadingRows]
  );
  const afterFiltering = useCallback(
    (data: any[]) => {
      if (props.groupedByColumnName) calculateRowGroupCounts(data);
      if (!props.groupedByColumnName || data.some((d) => d[props.rowKey]))
        return data;
      return [];
    },
    [props.loadingRows]
  );
  const calculateRowGroupCounts = useCallback(
    (data: any[]) => {
      if (!props.groupedByColumnName) return;
      rowGroupCounts.current = data
        .filter((d) => d[props.rowKey])
        .reduce((acc, d) => {
          const key = d[props.groupedByColumnName!];
          const count = acc[key];
          if (!count)
            return {
              ...acc,
              [key]: 1,
            };
          else {
            return {
              ...acc,
              [key]: count + 1,
            };
          }
        }, {});
    },
    [props.loadingRows]
  );
  const getCount = useCallback(
    (newFilters: TFilter[]): number => {
      let result = initialFilter(props.data);
      const group = activeGroup.current;
      result = filter({
        records: result,
        filters: group.filters
          ? [
              ...newFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...group.filters,
            ]
          : newFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      return result
        .filter((x) => !!x[props.rowKey])
        .reduce((acc, x) => {
          if (acc.includes(x[props.rowKey])) return acc;
          else return [...acc, x[props.rowKey]];
        }, []).length;
    },
    [props.loadingRows]
  );
  const executeFilters = useCallback(
    (newFilters: TFilter[]) => {
      let result = initialFilter(props.data);
      const group = activeGroup.current;
      result = filter({
        records: result,
        filters: group.filters
          ? [
              ...newFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...group.filters,
            ]
          : newFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      setFiltersToQS({
        filters: newFilters,
      });
      calculateRowGroupCounts(result);
      props.setFilters(newFilters);
      selectedStrategy.current = null;
      clearTopFilter.current?.();
      props.gridApi.current?.setGridOption('rowData', afterFiltering(result));
    },
    [props.loadingRows]
  );
  const executeGroupFilters = useCallback(
    (newGroup: TGroup, currentFilters: TFilter[]) => {
      props.gridApi.current?.resetRowHeights();
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      scrollTimeout.current = setTimeout(() => {
        const gridBody = document.getElementsByClassName(
          'ag-body-horizontal-scroll-viewport'
        )[0];
        gridBody.scrollLeft = 0;
      }, 500);
      const newGroupFilters = newGroup.filters ?? [];
      const oldGroupFilters = activeGroup.current.filters ?? [];
      if (
        newGroupFilters.length === oldGroupFilters.length &&
        newGroup.type !== 'user' &&
        newGroup.type === activeGroup.current.type &&
        newGroupFilters.every((n) =>
          oldGroupFilters
            .map((old) => old.filterInfoId)
            .includes(n.filterInfoId)
        )
      ) {
        activeGroup.current = newGroup;
        return;
      }
      activeGroup.current = newGroup;
      let result = initialFilter(props.data);
      calculateRowGroupCounts(result);
      result = filter({
        records: result,
        filters: newGroup.filters
          ? [
              ...currentFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...newGroup.filters,
            ]
          : currentFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      props.gridApi.current?.setGridOption('rowData', afterFiltering(result));
    },
    [props.loadingRows, props.data]
  );
  const executeTopFilters = useCallback(
    (newFilters: TFilter[]) => {
      excludeEtf.current = false;
      let result = initialFilter(props.data);
      const group = activeGroup.current;
      selectedStrategy.current = null;
      result = filter({
        records: result,
        filters: group.filters
          ? [
              ...newFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...group.filters,
            ]
          : newFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      setFiltersToQS({
        filters: newFilters,
      });
      calculateRowGroupCounts(result);
      props.setFilters(newFilters);
      props.gridApi.current?.setGridOption('rowData', afterFiltering(result));
    },
    [props.loadingRows]
  );
  const executeStrategyFilters = useCallback(
    (strategy: TStrategy | null) => {
      let result = initialFilter(props.data);
      const group = activeGroup.current;
      const strFilters =
        strategy?.preDefinedValues
          ?.filter((x) =>
            props.filtersInfo.some((f) => f.id === x.filterInfoId)
          )
          .map((x) => {
            const filter = props.filtersInfo.find(
              (f) => f.id === x.filterInfoId
            );
            return {
              ...filter!,
              filterInfoId: filter!.id,
              value: x.value,
            };
          }) ?? [];
      props.setFilters(strFilters);
      selectedStrategy.current = strategy;
      clearTopFilter.current?.();
      result = filter({
        records: result,
        filters: [
          ...(strategy?.preDefinedValues ?? []),
          ...(group.filters ?? []),
        ],
      });
      setFiltersToQS({
        filters: strFilters,
        strategy:
          strategy && strategy.type === StrategyTypeEnum.user
            ? undefined
            : strategy,
      });
      calculateRowGroupCounts(result);
      props.gridApi.current?.setGridOption('rowData', result);
    },
    [props.loadingRows]
  );
  const executeSearchTextFilter = useCallback(
    (text: string, newFilters: TFilter[]) => {
      searchedText.current = text;
      props.afterSearchTextChanged(text);
      let result = initialFilter(props.data);

      const group = activeGroup.current;
      result = filter({
        records: result,
        filters: group.filters
          ? [
              ...newFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...group.filters,
            ]
          : newFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      calculateRowGroupCounts(result);
      props.gridApi.current?.setGridOption('rowData', afterFiltering(result));
    },
    [props.loadingRows]
  );
  const executeToggleGrouping = useCallback(
    (enabled: boolean, newFilters: TFilter[]) => {
      isWithoutGrouping.current = !enabled;
      if (!props.groupedByColumnName) return;
      let result = initialFilter(props.data);
      const group = activeGroup.current;
      result = filter({
        records: result,
        filters: group.filters
          ? [
              ...newFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...group.filters,
            ]
          : newFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      props.gridApi.current?.setGridOption('rowData', afterFiltering(result));
    },
    [props.loadingRows]
  );
  const executeEtfFilter = useCallback(
    (showEtf: boolean, newFilters: TFilter[]) => {
      excludeEtf.current = !showEtf;
      if (!props.groupedByColumnName) return;
      const group = activeGroup.current;
      let result = initialFilter(props.data);
      // props.updateTopFilters.current(
      // props.originalTopFilters?.map((item) => {
      //     if (showEtf) return item;
      //     const records = filter({
      //       records: props.data,
      //       filters: item.preDefinedValues,
      //     });
      //     const count = records.filter((x) => !!x[props.rowKey]).filter((item) =>
      //       !item[config.fundscreenerColumns.etf]
      //     )
      //       .reduce((acc, x) => {
      //         if (acc.includes(x[props.rowKey])) return acc;
      //         else return [...acc, x[props.rowKey]];
      //       }, []).length;
      //     return { ...item, count };
      //   }) ?? []
      // );
      result = filter({
        records: result,
        filters: group.filters
          ? [
              ...newFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...group.filters,
            ]
          : newFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      props.gridApi.current?.setGridOption('rowData', afterFiltering(result));
    },
    [props.loadingRows]
  );
  const executeStopForbiddenFilter = useCallback(
    (showStopForbidden: boolean, newFilters: TFilter[]) => {
      excludeStoppedForbiddenStocks.current = !showStopForbidden;
      const group = activeGroup.current;
      let result = initialFilter(props.data);
      result = filter({
        records: result,
        filters: group.filters
          ? [
              ...newFilters.map((x) => ({
                filterInfoId: x.filterInfoId,
                value: x.value,
              })),
              ...group.filters,
            ]
          : newFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
      });
      props.gridApi.current?.setGridOption('rowData', afterFiltering(result));
    },
    [props.loadingRows]
  );
  const defaultRows = useMemo<any[]>(() => {
    let result = initialFilter(props.data);
    const group = activeGroup.current;
    result = filter({
      records: result,
      filters: group.filters
        ? [
            ...props.initialFilters.map((x) => ({
              filterInfoId: x.filterInfoId,
              value: x.value,
            })),
            ...group.filters,
          ]
        : props.initialFilters.map((x) => ({
            filterInfoId: x.filterInfoId,
            value: x.value,
          })),
    });
    calculateRowGroupCounts(result);
    return afterFiltering(result);
  }, [props.loadingRows]);
  return {
    defaultStrategy,
    defaultRows,
    clearTopFilter,
    selectedStrategy: selectedStrategy.current,
    rowGroupCounts,
    activeGroup,
    excludeStoppedForbiddenStocks,
    excludeEtf,
    isWithoutGrouping,
    executeStopForbiddenFilter,
    searchByText,
    getCount,
    executeFilters,
    executeGroupFilters,
    executeTopFilters,
    executeStrategyFilters,
    executeSearchTextFilter,
    executeToggleGrouping,
    executeEtfFilter,
  };
};
export default useRows;
