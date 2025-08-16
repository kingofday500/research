import { GridApi } from 'ag-grid-community';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import useAgGrid from 'modules/Shared/Hooks/Screener/useAgGrid';
import useColumns from 'modules/Shared/Hooks/Screener/useColumns';
import useControl from 'modules/Shared/Hooks/Screener/useControl';
import useFilters from 'modules/Shared/Hooks/Screener/useFilters';
import useRows from 'modules/Shared/Hooks/Screener/useRows';
import useSearch from 'modules/Shared/Hooks/Screener/useSearch';
import useUserData from 'modules/Shared/Hooks/Screener/useUserData';
import {
  ScreenerTypeEnum,
  TCategory,
  TColumn,
  TCompareInfo,
  TGroup,
  TStrategy,
  TTopFilter,
} from 'modules/Shared/Models/Screener';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/shared/screener/index.module.scss';
import { useRef } from 'react';
import { Spinner } from 'react-kod';
import CustomAgGrid2 from '../CustomAgGrid2';
import Actions from './Actions.mobile';
import BotRecords from './BotRecords';
import Compare from './Compare';
import EmptyTable from './EmptyTable';
import FiltersButton from './FiltersButton';
import GroupRowRenderer from './GroupRowRenderer';
import Groups from './Groups';
import GroupsSidebar from './GroupsSidebar';
import StrategiesButton from './StrategiesButton';
import TopFilter from './TopFilter';
import { mergeClass } from 'helpers/utils/string';
const AddStarredItemModal = dynamic(() => import('./AddStarredItemModal'), {
  ssr: false,
});
interface IScreener {
  title: string;
  topFilters?: TTopFilter;
  columns: TColumn[];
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
const Screener = (props: IScreener) => {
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
    columns: props.columns,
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
    columns: props.columns,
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
        columns: props.columns,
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
      </section>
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
          columns={props.columns}
          rowKey={props.rowKey}
          iconAltPrefix={props.iconAltPrefix}
          groupedByColumnName={props.groupedByColumnName}
          watchListApiAddress={props.watchListApiAddress}
        />
      )}
    </ScreenerContext.Provider>
  );
};
export default Screener;
