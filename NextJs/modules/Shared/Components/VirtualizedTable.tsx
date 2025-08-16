import React, {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AutoSizer,
  Column,
  Index,
  RowMouseEventHandlerParams,
  Table,
  TableCellProps,
  TableHeaderProps,
  TableRowProps,
  defaultTableRowRenderer,
} from 'react-virtualized';

import styles from 'public/styles/app/shared/virtualized-table.module.scss';
interface InitSortProps {
  key: string;
  mode: 'asc' | 'desc';
  isAbsoluteValue?: boolean;
}
export interface IMinimalVirtualizedTableColumn {
  field: string;
  label: ReactNode;
  minWidth: number;
  className?: string;
  width: (parentWidth: number) => number;
  headerRenderer?: (props: TableHeaderProps) => React.ReactNode;
  cellRenderer?: (
    props: TableCellProps,
    selectedIndex?: number
  ) => React.ReactNode;
  sortable?: boolean;
  afterSort?: (key: string, mode: 'asc' | 'desc') => void;

  sortFunction?: (data: any[], sortMode: 'asc' | 'desc') => any[];
}

interface IMinimalVirtualizedTable<T> {
  className?: string;
  data: T[];
  columns: IMinimalVirtualizedTableColumn[];
  collapsedComponent?: (
    props: T,
    onBack?: () => void,
    symbol?: string
  ) => JSX.Element;
  onRowClick?: (info?: RowMouseEventHandlerParams) => void;
  rowHeight: number;
  headerHeight?: number;
  initSort?: InitSortProps;
  sortable?: boolean;
}

const VirtualizedTable = <T,>(props: IMinimalVirtualizedTable<T>) => {
  const tblRef = useRef<Table | null>(null);
  const [selectedRow, selectRow] = useState<number>(-1);
  const [selectedRowData, setSelectedRowData] = useState<T | null>(null);
  const [tableWidth, setTableWidth] = useState(
    props.columns.reduce((acc, c) => acc + c.minWidth, 0)
  );
  const [sort, setSort] = useState<{ key: string; mode: 'asc' | 'desc' }>(
    props.initSort || { key: '', mode: 'desc' }
  );
  const headerHeight = props.headerHeight || 30;
  const data = props.data || [];

  const tblMinWidth = useMemo(
    () => props.columns.reduce((acc, c) => acc + c.minWidth, 0),
    [props.columns]
  );
  const getRowHeight = useCallback(
    ({ index }: Index) => {
      return props.rowHeight;
    },
    [selectedRow, props.rowHeight]
  );

  const rowRenderer = useCallback(
    (params: TableRowProps) => {
      const { index, style, key, rowData } = params;

      if (index === selectedRow && !!props.collapsedComponent) {
        return (
          <div style={style} key={key}>
            {defaultTableRowRenderer({
              ...params,
              style: {
                width: style.width,
                height: props.rowHeight,
                minHeight: props.rowHeight,
                borderBottom: 'none',
              },
            })}
            {props.collapsedComponent(rowData)}
          </div>
        );
      }
      return defaultTableRowRenderer(params);
    },
    [selectedRow, props.collapsedComponent, props.rowHeight]
  );

  const handleClickRow = useCallback(
    (info: RowMouseEventHandlerParams) => {
      props.onRowClick?.(info);

      selectRow((prevRow) => (prevRow === info.index ? -1 : info.index));
    },
    [data, props.onRowClick]
  );

  const handleSort = useCallback((field: string) => {
    setSort((prevSort) => {
      if (prevSort.key !== field) {
        return { key: field, mode: 'desc' };
      } else {
        const newMode = prevSort.mode === 'asc' ? 'desc' : 'asc';
        return { key: field, mode: newMode };
      }
    });
  }, []);
  const sortedData = useMemo(() => {
    if (!sort.key) return props.data;

    const { key, mode } = sort;
    const isAbs = props.initSort?.isAbsoluteValue;

    return [...props.data].sort((a, b) => {
      let aValue =
        isAbs && typeof (a as any)[key] === 'number'
          ? Math.abs((a as any)[key])
          : (a as any)[key];
      let bValue =
        isAbs && typeof (b as any)[key] === 'number'
          ? Math.abs((b as any)[key])
          : (b as any)[key];

      if (isAbs) {
        aValue = typeof aValue === 'number' ? Math.abs(aValue) : aValue;
        bValue = typeof bValue === 'number' ? Math.abs(bValue) : bValue;
      }

      if (aValue < bValue) return mode === 'asc' ? -1 : 1;
      if (aValue > bValue) return mode === 'asc' ? 1 : -1;
      return 0;
    });
  }, [props.data, sort, props.initSort?.isAbsoluteValue]);

  useEffect(() => {
    tblRef.current?.recomputeRowHeights();
    tblRef.current?.forceUpdate();
  }, [selectedRow]);
  useEffect(() => {
    const width = props.columns.reduce((acc, column) => {
      return acc + column.width(window.innerWidth);
    }, 0);
    setTableWidth(Math.max(width, tblMinWidth));
  }, [props.columns, tblMinWidth]);

  return (
    <div
      className={`virtualized-table ${props.className || ''} ${styles.wrapper}`}
    >
      {selectedRowData && props.collapsedComponent && (
        <props.collapsedComponent
          {...selectedRowData}
          symbol="symbol"
          onBack={() => {
            setSelectedRowData(null);
            props.onRowClick?.();
          }}
        />
      )}
      <AutoSizer>
        {({ width, height }) => (
          <Table
            ref={tblRef}
            rowClassName="table-row"
            headerHeight={headerHeight}
            width={tableWidth}
            height={height}
            rowHeight={getRowHeight}
            rowCount={sortedData.length}
            rowGetter={({ index }) => sortedData[index]}
            rowRenderer={rowRenderer}
            onRowClick={handleClickRow}
            overscanRowCount={5}
          >
            {props.columns.map((column) => (
              <Column
                key={column.field}
                label={column.label}
                dataKey={column.field}
                width={column.width(tableWidth)}
                cellRenderer={
                  column.cellRenderer
                    ? (info) => column.cellRenderer?.(info, selectedRow)
                    : undefined
                }
                headerRenderer={({ label, dataKey }) => {
                  const isSorted = sort.key === column.field;
                  const direction = isSorted ? sort.mode : '';
                  return (
                    <div
                      onClick={() => {
                        if (column.sortable) handleSort(column.field);
                      }}
                      className={`header-cell ${column.sortable ? 'sortable' : ''} ${isSorted ? direction : ''}`}
                      style={{
                        cursor: column.sortable ? 'pointer' : 'default',
                      }}
                    >
                      <span className="header-label">{label}</span>
                    </div>
                  );
                }}
                className={column.className}
              />
            ))}
          </Table>
        )}
      </AutoSizer>
    </div>
  );
};

export default VirtualizedTable;

export const calcResponsiveWidth = (
  parentWidth: number,
  minWidth: number,
  fraction: number,
  totalMinWidth: number,
  totalColumns: number
) => {
  const isTight = parentWidth < totalMinWidth;
  return isTight
    ? parentWidth / totalColumns
    : Math.max(parentWidth * fraction, minWidth);
};
