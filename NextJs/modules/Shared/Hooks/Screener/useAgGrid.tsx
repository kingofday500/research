import {
  BodyScrollEvent,
  CellMouseOutEvent,
  CellMouseOverEvent,
  ColDef,
  RowHeightParams,
} from 'ag-grid-community';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import {
  changeQueryString,
  convertToQueryStrins,
  getQueryStrings,
} from 'helpers/utils/queryString';
import CommonHeader from 'modules/Shared/Components/Screener/Headers/CommonHeader';
import MainHeader from 'modules/Shared/Components/Screener/Headers/MainHeader';
import SharedContext from 'modules/Shared/Context/index';
import {
  DataTypeEnum,
  TGroup,
  TPreDefinedValue,
} from 'modules/Shared/Models/Screener';
import {
  MutableRefObject,
  useCallback,
  useContext,
  useMemo,
  useRef,
} from 'react';
import useApi from '../useApi';
const donutCellHeight = 100;
interface IUseAgGrid {
  rowKey: string;
  activeGroup: MutableRefObject<TGroup>;
  updateWatchListApiAddress?: string;
  loadingRows?: boolean;
  executeSearchTextFilter: (
    text: string,
    newFilters: TPreDefinedValue[]
  ) => void;
}
const useAgGrid = (props: IUseAgGrid) => {
  const mainColWidth = useRef<number | null>();
  const [update, loading, res] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
  });
  const { auth } = useContext(SharedContext);
  const components = useMemo(() => {
    return {
      agColumnHeader: (headerProps: any) => {
        switch (headerProps.dataType) {
          case DataTypeEnum.BuyUrl:
            return <div></div>;
          case DataTypeEnum.Main:
            return (
              <MainHeader
                {...headerProps}
                executeSearchTextFilter={props.executeSearchTextFilter}
                //executeBookmarksFilter={props.executeBookmarksFilter}
              />
            );
          default:
            return <CommonHeader {...headerProps} />;
        }
      },
    };
  }, [props.loadingRows]);
  const getRowHeight = useCallback((params: RowHeightParams<any, any>) => {
    if (!params.data[props.rowKey]) return 28;
    const cols = params.api.getColumnDefs();
    let multiCols = cols
      ?.filter((x) => {
        const c = x as any;
        return (
          c.headerComponentParams.dataType === DataTypeEnum.Multiline &&
          params.data &&
          params.data[props.rowKey]
        );
      })
      .map((x) => {
        const values = params.data
          ? (
              params.data[
                (x as any).headerComponentParams
                  .name as keyof typeof params.data
              ] as string
            )?.split(',')
          : [];
        if (!values?.length) return 0;
        return values.reduce(
          (acc: number, line: string) => acc + Math.ceil(line.length / 21),
          0
        );
      });
    const donutCol = cols?.some(
      (c: any) => c.headerComponentParams.dataType === DataTypeEnum.DonutChart
    );
    if (multiCols?.length) {
      const max = Math.max(...multiCols) * 18 + 20;
      return Math.max(max > 120 ? max : 120, donutCellHeight);
    } else if (!!donutCol) return donutCellHeight;
    else return 50;
  }, []);
  const onSortChanged = useCallback((params: any) => {
    const col = params.columns[params.columns.length - 1];
    let queries = getQueryStrings();
    queries.sortColId = col.colDef.headerComponentParams.id;
    queries.sort = col.sort;
    changeQueryString(
      `${window.location.href.split('?')[0]}?${convertToQueryStrins(queries)}`
    );
  }, []);
  const onCellMouseOver = useCallback((params: CellMouseOverEvent) => {
    const $elm = document.getElementById(
      `buy-url-${
        params.data ? params.data[props.rowKey as keyof typeof params.data] : ''
      }`
    );
    if ($elm) $elm.style.visibility = 'visible';
  }, []);
  const onCellMouseOut = useCallback((params: CellMouseOutEvent) => {
    const $elm = document.getElementById(
      `buy-url-${
        params.data ? params.data[props.rowKey as keyof typeof params.data] : ''
      }`
    );
    if ($elm) $elm.style.visibility = 'hidden';
    //events.onCellMouseOut?.(params);
  }, []);
  const onColumnMoved = useCallback((params: any) => {
    if (params.finished) {
      let sourceId = params.column?.colDef?.headerComponentParams?.id;
      const group = props.activeGroup.current;
      let sourceIdx = group?.columns.findIndex((id) => id === sourceId);
      if (typeof sourceIdx !== 'undefined' && sourceIdx > -1) {
        let cols = [...(group?.columns ?? [])];
        cols.splice(sourceIdx, 1)[0];
        cols.splice(params.toIndex, 0, sourceId);
        group.columns = cols;
        props.activeGroup.current = group;
        if (auth && props.updateWatchListApiAddress)
          update.put(props.updateWatchListApiAddress, group);
      }
    }
  }, []);
  const onBodyScroll = useCallback((e: BodyScrollEvent) => {
    if (!detectingIsMobile()) return;
    const cols = e.api?.getColumnDefs();
    if (!cols) return;
    e.api?.setGridOption(
      'columnDefs',
      cols.map((c: ColDef) => {
        if (c.headerComponentParams.dataType === DataTypeEnum.Main) {
          if (!mainColWidth.current) {
            mainColWidth.current = c.minWidth;
          }
          const originalMinWidth = mainColWidth.current ?? 230;
          const width = e.left > 2 ? originalMinWidth - 90 : originalMinWidth;
          return {
            ...c,
            maxWidth: width,
            minWidth: width-1,
          };
        } else return c;
      })
    );
  }, []);
  return {
    components,
    getRowHeight,
    onSortChanged,
    onCellMouseOver,
    onCellMouseOut,
    onColumnMoved,
    onBodyScroll,
  };
};
export default useAgGrid;
