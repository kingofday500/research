import { GridApi } from 'ag-grid-community';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import useAgGrid from 'modules/Shared/Hooks/Screener2/useAgGrid';
import useColumns from 'modules/Shared/Hooks/Screener2/useColumns';
import useControl from 'modules/Shared/Hooks/Screener2/useControl';
import useFilters from 'modules/Shared/Hooks/Screener2/useFilters';
import useRows from 'modules/Shared/Hooks/Screener2/useRows';
import useSearch from 'modules/Shared/Hooks/Screener2/useSearch';
import useUserData from 'modules/Shared/Hooks/Screener2/useUserData';
import {
  ScreenerTypeEnum,
  TCategory,
  TColumnInfo,
  TCompareInfo,
  TFilterInfo,
  TGroup,
  TStrategy,
  TTopFilter,
} from 'modules/Shared/Models/Screener2';
import { useRef } from 'react';
import Actions from './Actions.mobile';
import styles from 'public/styles/app/shared/screener/index.module.scss';
import { mergeClass } from 'helpers/utils/string';
import TopFilter from './TopFilter';
import FiltersButton from './FiltersButton';
import StrategiesButton from './StrategiesButton';
import Groups from './Groups';
import GroupsSidebar from './GroupsSidebar';
import CustomAgGrid2 from '../CustomAgGrid2';
import GroupRowRenderer from './GroupRowRenderer';
import EmptyTable from './EmptyTable';
import { Spinner } from 'react-kod';
import Compare from './Compare';
import BotRecords from './BotRecords';
import dynamic from 'next/dynamic';
const AddStarredItemModal = dynamic(() => import('./AddStarredItemModal'), {
  ssr: false,
});
interface IScreenerProps {
  id?: string;
  className?: string;
  title: string;
  topFilters?: TTopFilter;
  columnsInfo: TColumnInfo[];
  columns: string[];
  filtersInfo: TFilterInfo[];
  loadingRows?: boolean;
  rows: any[];
  groups: TGroup[];
  rowKey: string;
  iconAltPrefix: string;
  ignoreSecondTextInSearch?: boolean;
  groupedByColumnName?: string;
  strategies: TStrategy[];
  categories: TCategory[];
  disableGroupActions?: boolean;
  userStrategiesApiAddress?: string;
  watchListApiAddress?: string;
  userDataApiAddress?: string;
  type: ScreenerTypeEnum;
  compareInfo?: TCompareInfo;
  suppressColumnVirtualisation?: boolean;
  suppressRowVirtualisation?: boolean;
  isBot?: boolean;
}
export const Screener = (props: IScreenerProps) => {
  const gridApi = useRef<GridApi | null>(null);
  const {
    compareInfo,
    compareItems,
    setCompareItems,
    toggleCompare,
    isStarModalOpen,
    toggleStarModal,
    toggleToShowEtf,
    filtersModalIsOpen,
    toggleFiltersModal,
    updateTopFilters,
  } = useControl({
    compareInfo: props.compareInfo,
  });
  const {
    searchTextRef,
    afterSearchTextChanged,
    addSubscriber,
    removeSubscriber,
  } = useSearch();
  const { loading, defaultColumns, defaultGroup, setActiveGroupColumns } =
    useColumns({
      columnsInfo: props.columnsInfo,
      columns: props.columns,
      groups: props.groups,
      searchTextRef,
      rowKey: props.rowKey,
      iconAltPrefix: props.iconAltPrefix,
      ignoreSecondTextInSearch: props.ignoreSecondTextInSearch,
      gridApi,
      isBot: props.isBot,
      type: props.type,
      groupedByColumnName: props.groupedByColumnName,
      mainCellSearchTextSubscribe: addSubscriber,
      mainCellSearchTextUnsubscribe: removeSubscriber,
    });
  const { filters, setFilters, defaultActiveTopFilter } = useFilters({
    filtersInfo: props.filtersInfo,
    topFilter: props.topFilters,
  });
  const {
    loadingUserData,
    groups,
    userStrategies,
    setGroups,
    setUserStrategies,
    handleUpdateGroupColumns,
    getUserData,
  } = useUserData({
    gridApi,
    defaultGroup,
    setActiveGroupColumns,
    groups: props.groups,
    address: props.userDataApiAddress,
  });
  const {
    defaultRows,
    clearTopFilter,
    selectedStrategy,
    rowGroupCounts,
    activeGroup,
    isWithoutGrouping,
    excludeEtf,
    excludeStoppedForbiddenStocks,
    getCount,
    executeFilters,
    executeTopFilters,
    executeGroupFilters,
    executeStrategyFilters,
    executeSearchTextFilter,
    executeToggleGrouping,
    executeEtfFilter,
    executeStopForbiddenFilter,
    searchByText,
  } = useRows({
    type: props.type,
    columnsInfo: props.columnsInfo,
    filtersInfo: props.filtersInfo,
    data: props.rows,
    defaultColumns,
    defaultGroup,
    initialFilters: filters,
    rowKey: props.rowKey,
    groupedByColumnName: props.groupedByColumnName,
    gridApi,
    strategies: props.strategies,
    ignoreSecondTextInSearch: props.ignoreSecondTextInSearch,
    defaultActiveTopFilter,
    loadingRows: props.loadingRows,
    setFilters,
    afterSearchTextChanged,
  });
  const {
    components,
    getRowHeight,
    onSortChanged,
    onCellMouseOut,
    onCellMouseOver,
    onColumnMoved,
    onBodyScroll,
  } = useAgGrid({
    rowKey: props.rowKey,
    loadingRows: props.loadingRows,
    activeGroup,
    updateWatchListApiAddress: props.watchListApiAddress,
    executeSearchTextFilter,
  });

  return (
    <ScreenerContext.Provider
      value={{
        title: props.title,
        type: props.type,
        defaultGroups: props.groups,
        gridApi,
        rowKey: props.rowKey,
        filters,
        defaultActiveTopFilter,
        categories: props.categories,
        groupedByColumnName: props.groupedByColumnName,
        userStrategiesApiAddress: props.userStrategiesApiAddress,
        watchListApiAddress: props.watchListApiAddress,
        selectedStrategy,
        clearTopFilter,
        columnsInfo: props.columnsInfo,
        filtersInfo: props.filtersInfo,
        userStrategies,
        loadingUserData,
        strategies: props.strategies,
        rowGroupCounts,
        compareItems,
        compareInfo,
        activeGroup,
        excludeStoppedForbiddenStocks,
        excludeEtf,
        isWithoutGrouping,
        toggleToShowEtf,
        toggleCompare,
        toggleStarModal,
        setCompareItems,
        handleUpdateGroupColumns,
        setUserStrategies,
        getCount,
        executeFilters,
        executeTopFilters,
        executeGroupFilters,
        executeStrategyFilters,
        executeToggleGrouping,
        executeStopForbiddenFilter,
        executeEtfFilter,
        updateTopFilters,
      }}
    >
      <div className="only-mobile">
        <Actions
          hasCompare={!!props.compareInfo}
          strategies={props.strategies}
          filtersModalIsOpen={filtersModalIsOpen}
          toggleFiltersModal={toggleFiltersModal}
        />
      </div>
      <section className={`${styles.screener} ${props.type}`}>
        <h1>{props.title}</h1>
        <div className={mergeClass(styles.topFiltersAndModals, 'only-desktop')}>
          {props.topFilters && (
            <TopFilter
              defaultValue={defaultActiveTopFilter}
              data={props.topFilters}
            />
          )}

          <div className={styles.modalBtns}>
            <FiltersButton
              forMobile={false}
              filtersModalIsOpen={filtersModalIsOpen}
              toggleFiltersModal={toggleFiltersModal}
            />
            {!!props.strategies?.length && <StrategiesButton />}
          </div>
        </div>

        <div className={styles.groupsWrapper}>
          <Groups
            defaultGroup={defaultGroup}
            groups={groups}
            setGroups={setGroups}
          />
          <div className="only-desktop">
            <GroupsSidebar executeEtfFilter={executeEtfFilter} />
          </div>
        </div>

        {!props.isBot ? (
          !loading && !props.loadingRows ? (
            <CustomAgGrid2
              className={`grid ${styles.grid}`}
              columnDefs={defaultColumns}
              rowData={defaultRows}
              components={components}
              onGridReady={(params) => {
                gridApi.current = params.api;
                getUserData();
              }}
              isFullWidthRow={
                props.groupedByColumnName
                  ? (params: any) => !params.rowNode.data?.[props.rowKey]
                  : undefined
              }
              fullWidthCellRenderer={
                props.groupedByColumnName ? GroupRowRenderer : undefined
              }
              getRowHeight={getRowHeight}
              onSortChanged={onSortChanged}
              noRowsOverlayComponent={() => (
                <EmptyTable toggleFiltersModal={toggleFiltersModal} />
              )}
              onCellMouseOut={onCellMouseOut}
              onCellMouseOver={onCellMouseOver}
              onColumnMoved={onColumnMoved}
              suppressColumnVirtualisation={props.suppressColumnVirtualisation}
              suppressRowVirtualisation={props.suppressRowVirtualisation}
              onBodyScroll={onBodyScroll}
              disableAuthOverlay={
                groups.findIndex((g) => g.id === activeGroup.current.id) ===
                  0 && filters?.length == 0
              }
            />
          ) : (
            <div className={styles.gridLoader}>
              <Spinner />
            </div>
          )
        ) : (
          <BotRecords
            records={props.rows}
            recordIdProp={props.rowKey}
            columns={defaultColumns}
          />
        )}
        <Compare />
        {isStarModalOpen && (
          <AddStarredItemModal
            data={props.rows}
            filters={filters}
            type={props.type}
            searchByText={searchByText}
            close={() => toggleStarModal(false)}
            activeGroup={activeGroup}
            handleUpdateGroupColumns={handleUpdateGroupColumns}
            executeGroupFilters={executeGroupFilters}
            columnsInfo={props.columnsInfo}
            rowKey={props.rowKey}
            iconAltPrefix={props.iconAltPrefix}
            groupedByColumnName={props.groupedByColumnName}
            watchListApiAddress={props.watchListApiAddress}
          />
        )}
      </section>
    </ScreenerContext.Provider>
  );
};
