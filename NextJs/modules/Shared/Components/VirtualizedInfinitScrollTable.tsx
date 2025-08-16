import config from 'config';
import { apiClientAxios } from 'config/api';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { convertToQueryString } from 'helpers/utils/queryString';
import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/virualized-infinit-scroll-table.module.scss';
import {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { Spinner } from 'react-kod';
import {
  AutoSizer,
  Column,
  Index,
  IndexRange,
  InfiniteLoader,
  RowMouseEventHandlerParams,
  Table,
  TableCellProps,
  TableHeaderProps,
  TableRowProps,
  defaultTableRowRenderer,
} from 'react-virtualized';
import { Response } from '../Models';
export interface IIVirtualizedInfinitScrollTableColumn {
  field: string;
  label: ReactNode;
  minWidth: number;
  className?: string;
  width: (parnetWidth: number) => number;
  headerRenderer?: (props: TableHeaderProps) => React.ReactNode;
  cellRenderer?: (
    props: TableCellProps,
    selectedIndex?: number
  ) => React.ReactNode;
}
interface IVirtualizedInfinitScrollTable<T> {
  className?: string;
  url: string;
  params?: { [key: string]: any };
  pageSize: number;
  columns: IIVirtualizedInfinitScrollTableColumn[];
  collapsedComponent?: (
    props: T,
    onBack?: () => void,
    symbol?: string
  ) => JSX.Element;
  onRowClick?: (info?: RowMouseEventHandlerParams) => void;
  rowHeight: number;
  collapsedRowHeigth?: number;
  mobileSizeCollapsedRowHeigth?: number;
}
const VirtualizedInfinitScrollTable = <T,>(
  props: IVirtualizedInfinitScrollTable<T>
) => {
  const tblRef = useRef<Table | null>(null);
  const pageNumber = useRef<number>(1);
  const [selectedRow, selectRow] = useState<number>(-1);
  const [selectedRowData, setSelectedRowData] = useState<T | null>(null);
  const initilized = useRef(false);
  const isNexPageLoading = useRef<boolean>(false);
  const hasNextPage = useRef(true);
  const [data, setData] = useState<T[]>([]);

  const loadMore = useCallback(
    (indexRange: IndexRange): Promise<T[] | null> =>
      new Promise<T[] | null>((resolve, reject) => {
        if (isNexPageLoading.current || !hasNextPage.current) return;
        isNexPageLoading.current = true;
        const params = convertToQueryString({
          ...(props.params ?? {}),
          pageNumber: pageNumber.current,
          pageSize: props.pageSize,
        });
        apiClientAxios
          .get<Response<T[]>>(`${props.url}${params}`)
          .then((res) => {
            pageNumber.current += 1;
            const items = res.data.data as T[];
            if (res.data.isSuccess) {
              if (!items.length || items.length < props.pageSize) {
                hasNextPage.current = false;
              }
              resolve(items);
              const init = initilized.current;
              setData((s) => (!init ? items : [...s, ...items]));
            }
          })
          .catch((err) => {
            reject(err);
          })
          .finally(() => {
            initilized.current = true;
            isNexPageLoading.current = false;
          });
      }),
    [props.params, props.pageSize, initilized]
  );
  const getRowHeight = useCallback(
    ({ index }: Index) => {
      const isMobileSize = config.breakpoints.xl > window.outerWidth;
      if (index !== selectedRow) return props.rowHeight;
      else if (!isMobileSize)
        return props.collapsedRowHeigth ?? 2 * props.rowHeight;
      else return props.mobileSizeCollapsedRowHeigth ?? 4 * props.rowHeight;
    },
    [selectedRow]
  );
  const rowRenderer = useCallback(
    (params: TableRowProps) => {
      const { index, style, className, key, rowData } = params;
      if (index === selectedRow && !!props.collapsedComponent) {
        return (
          <div
            style={{
              ...style,
              right: 0,
              left: 'auto',
              paddingLeft: 17,
              paddingRight: 0,
              display: 'flex',
              flexDirection: 'column',
              borderBottom: 'solid 1px var(--border)',
              backgroundColor: 'rgba(var(--hoverRgb),0.5)',
            }}
            key={key}
          >
            {defaultTableRowRenderer({
              ...params,
              style: {
                width: style.width,
                height: props.rowHeight,
                minHeight: props.rowHeight,
                borderBottom: 'none',
              },
            })}
            {<props.collapsedComponent {...rowData} />}
          </div>
        );
      }
      return defaultTableRowRenderer(params);
    },
    [selectedRow]
  );
  const handleClickRow = useCallback(
    (info: RowMouseEventHandlerParams) => {
      props.onRowClick?.(info);
      if (detectingIsMobile()) {
        setSelectedRowData(data[info.index]);
      } else {
        selectRow(info.index);
      }
    },
    [data]
  );
  const tblMinWidth = useMemo(
    () => props.columns.reduce((acc, c) => acc + c.minWidth, 0),
    [props.columns]
  );
  const isRowLoaded = useCallback(
    ({ index }: { index: number }) => {
      return !!data[index] || !hasNextPage;
    },
    [hasNextPage]
  );
  useEffect(() => {
    hasNextPage.current = true;
    initilized.current = false;
    pageNumber.current = 1;
    loadMore({ startIndex: 0, stopIndex: props.pageSize - 1 });
  }, [props.params, props.pageSize]);
  useEffect(() => {
    tblRef.current?.recomputeRowHeights();
    tblRef.current?.forceUpdate();
  }, [selectedRow]);

  return (
    <div
      className={mergeClass(
        styles.virualizedInfinitScrollTable,
        props.className,
        [!initilized, 'center']
      )}
    >
      {/* show only mobile */}
      <div
        className="only-mobile"
      >
        {selectedRowData && props.collapsedComponent && (
          <props.collapsedComponent
            {...selectedRowData}
            symbol={props.params?.symbol}
            onBack={() => {
              setSelectedRowData(null);
              props.onRowClick?.();
            }}
          />
        )}
      </div>
      {/* show only mobile */}

      {initilized.current ? (
        <InfiniteLoader
          isRowLoaded={isRowLoaded}
          loadMoreRows={loadMore}
          rowCount={1000000}
        >
          {({ onRowsRendered, registerChild }) => (
            <AutoSizer>
              {({ width, height }) => (
                <Table
                  ref={(ref) => {
                    tblRef.current = ref;
                    registerChild(ref);
                  }}
                  onRowsRendered={onRowsRendered}
                  rowClassName="table-row"
                  headerHeight={30}
                  width={width > tblMinWidth ? width : tblMinWidth}
                  minWidth={tblMinWidth}
                  height={height}
                  rowHeight={getRowHeight}
                  rowCount={data.length}
                  rowGetter={({ index }) => data[index]}
                  rowRenderer={rowRenderer}
                  onRowClick={handleClickRow}
                >
                  {props.columns.map((c) => (
                    <Column
                      key={c.field}
                      label={c.label}
                      dataKey={c.field}
                      width={c.width(width)}
                      cellRenderer={
                        c.cellRenderer
                          ? (info) => c.cellRenderer?.(info, selectedRow)
                          : undefined
                      }
                      headerRenderer={c.headerRenderer}
                      className={c.className}
                    />
                  ))}
                </Table>
              )}
            </AutoSizer>
          )}
        </InfiniteLoader>
      ) : (
        <Spinner />
      )}
    </div>
  );
};
export default VirtualizedInfinitScrollTable;
