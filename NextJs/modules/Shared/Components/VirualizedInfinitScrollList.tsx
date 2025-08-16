import { apiClientAxios, ssoAxios } from 'config/api';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { convertToQueryString } from 'helpers/utils/queryString';
import styles from 'public/styles/app/shared/virtualized-infinit-scroll-list.module.scss';
import {
  CSSProperties,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react';
import {
  AutoSizer,
  Index,
  IndexRange,
  InfiniteLoader,
  List,
  RowMouseEventHandlerParams,
} from 'react-virtualized';
import { Response } from '../Models';
import Empty from './Empty';
interface IVirualizedInfinitScrollList<T> {
  url: string;
  params?: { [key: string]: any };
  pageSize: number;
  initData: T[];
  isSso?: boolean;
  apiResponseMapper?: (res: any) => T[];
  rowRenderer: ({ }: {
    index: number;
    style: CSSProperties;
    rowData: T;
  }) => JSX.Element;
  collapsedRowRenderer?: (
    props: T,
    onBack?: () => void,
    symbol?: string
  ) => JSX.Element;
  onRowClick?: (data: T) => void;
  className?: string;
  emptyList?: ReactNode;
  rowHeight: number;
  collapsedRowHeigth?: number;
  mobileSizeCollapsedRowHeigth?: number;
}
const VirualizedInfinitScrollList = <T,>(
  props: IVirualizedInfinitScrollList<T>
) => {
  const pageNumber = useRef<number>(1);
  const listRef = useRef<List | null>(null);
  const [selectedRow, selectRow] = useState<number>(-1);
  const [selectedRowData, setSelectedRowData] = useState<T | null>(null);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);
  const [data, setData] = useState<T[]>([]);

  const loadMore = useCallback(
    (params: IndexRange): Promise<T[] | null> =>
      new Promise<T[] | null>((resolve, reject) => {
        const params = convertToQueryString({
          ...(props.params ?? {}),
          pageNumber: pageNumber.current,
          pageSize: props.pageSize,
        });
        setIsNextPageLoading(true);
        (props.isSso ? ssoAxios : apiClientAxios)
          .get<Response<T[]>>(`${props.url}${params}`)
          .then((res) => {
            pageNumber.current += 1;
            if (res.data.isSuccess) {
              resolve(res.data.data);
              if (!!res.data.data) {
                setData((s) => [
                  ...s,
                  ...(props.apiResponseMapper
                    ? props.apiResponseMapper(res.data.data)
                    : (res.data.data as T[])),
                ]);
              }
            }
            setIsNextPageLoading(false);
          })
          .catch((err) => {
            reject(err);
            setIsNextPageLoading(false);
          });
      }),
    []
  );
  const getRowHeight = useCallback(
    ({ index }: Index) => {
      if (index !== selectedRow) return props.rowHeight;
      else if (!detectingIsMobile())
        return props.collapsedRowHeigth ?? 2 * props.rowHeight;
      else return props.mobileSizeCollapsedRowHeigth ?? 4 * props.rowHeight;
    },
    [selectedRow]
  );
  const rowRenderer = useCallback(
    (params: any) => {
      const { index, style, key, rowData } = params;
      if (index === selectedRow && !!props.collapsedRowRenderer) {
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
            {props.rowRenderer({
              ...params,
              style: {
                width: style.width,
                height: props.rowHeight,
                minHeight: props.rowHeight,
                borderBottom: 'none',
              },
            })}
            {<props.collapsedRowRenderer {...rowData} />}
          </div>
        );
      }
      return (
        <props.rowRenderer
          key={key}
          index={index}
          style={style}
          rowData={data[index]}
        />
      );
    },
    [data, selectedRow]
  );
  const handleClickRow = useCallback(
    (info: RowMouseEventHandlerParams) => {
      //TODO: If needs collapse row fix this part
      if (detectingIsMobile()) {
        setSelectedRowData(data[info.index]);
      } else {
        selectRow(info.index);
      }
      props.onRowClick?.(data[info.index]);
    },
    [data]
  );
  useEffect(() => {
    loadMore({ startIndex: 0, stopIndex: props.pageSize - 1 });
  }, []);
  useEffect(() => {
    listRef.current?.recomputeRowHeights();
    listRef.current?.forceUpdate();
  }, [selectedRow]);
  return (
    <div className={`${styles.virualizedInfinitScrollList} ${props.className}`}>
      {data?.length ? (
        <>
          <div className='only-mobile'>
            {selectedRowData && props.collapsedRowRenderer && (
              <props.collapsedRowRenderer
                {...selectedRowData}
                symbol={props.params?.symbol}
                onBack={() => setSelectedRowData(null)}
              />
            )}
          </div>
          <AutoSizer>
            {({ width, height }) => (
              <InfiniteLoader
                isRowLoaded={({ index }) => {
                  return !!data[index];
                }}
                loadMoreRows={
                  isNextPageLoading ? async (params) => { } : loadMore
                }
                rowCount={10000}
              >
                {({ onRowsRendered, registerChild }) => (
                  <List
                    ref={(ref) => {
                      listRef.current = ref;
                      registerChild(ref);
                    }}
                    onRowsRendered={onRowsRendered}
                    height={height}
                    rowCount={data.length}
                    rowHeight={getRowHeight}
                    rowRenderer={rowRenderer}
                    onRowClick={handleClickRow}
                    width={width}
                  />
                )}
              </InfiniteLoader>
            )}
          </AutoSizer>
        </>
      ) : (
        <div className={styles.empty_wrapper}>
          {props.emptyList ? props.emptyList : <Empty />}
        </div>
      )}
    </div>
  );
};
export default VirualizedInfinitScrollList;
