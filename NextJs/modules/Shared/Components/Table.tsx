import { sortAsc, sortDesc } from 'helpers/utils/sort';
import styles from 'public/styles/app/shared/table.module.scss';
import { ReactNode, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pagination, Spinner } from 'react-kod';
import EmptyList from './EmptyList';
import TextEllipsis from './TextEllipsis';
interface InitSortProps {
  key: string;
  mode: 'asc' | 'desc';
  isAbsoluteValue?: boolean;
}
export type TableColumns<T = any> = {
  key?: keyof T;
  title: ReactNode;
  isHeadNowrap?: boolean;
  sortable?: boolean;
  isAbsoluteValue?: boolean;
  headClassName?: string;
  cellClassName?: string;
  render?: (key: string, record: T) => ReactNode;
  sortFunction?: (
    data: { [key: string]: any }[] | null,
    sortMode: 'asc' | 'desc'
  ) => { [key: string]: any }[];
};

type Props<T> = {
  id?: string;
  columns: TableColumns<T>[];
  data: { [key: string]: any }[];
  sortable?: boolean;
  headerTextAlign?: 'right' | 'center' | 'left';
  contentTextAlign?: 'right' | 'center' | 'left';
  className?: string;
  hasPagination?: boolean;
  fixedLayout?: boolean;
  initSort?: InitSortProps;
  numberRows?: boolean;
  anchorCell?: boolean;
  rowsPerPage?: number;
  handleRowClick?: (item: T, e?: React.MouseEvent<HTMLTableRowElement>) => void;
  loading?: boolean;
  rowKey?: (item: T) => string;
  afterSort?: (key: string, mode: 'asc' | 'desc') => void;
  onCurrentDataChange?: (data: any) => void;
};
const Table = <T,>({
  id,
  columns,
  data,
  sortable,
  headerTextAlign,
  contentTextAlign,
  className,
  hasPagination,
  fixedLayout,
  initSort,
  numberRows,
  rowsPerPage = 50,
  loading,
  handleRowClick,
  rowKey,
  afterSort,
  onCurrentDataChange,
  anchorCell = false,
}: Props<T>) => {
  const { t } = useTranslation();
  const [sort, setSort] = useState<{
    key: string;
    mode: 'asc' | 'desc';
    isAbsoluteValue?: boolean;
  } | null>(
    initSort
      ? {
          key: initSort.key,
          mode: initSort.mode,
          isAbsoluteValue: initSort.isAbsoluteValue,
        }
      : null
  );
  const [currentPage, setCurrentPage] = useState(1);
  const firstPageIndex = (currentPage! - 1) * rowsPerPage!;
  const lastPageIndex = firstPageIndex + rowsPerPage!;
  const handlePages = (updatedPage: number) => setCurrentPage(updatedPage);
  // Set Sort State After Clicking On Column Header
  const requestSort = (key: string, isAbsoluteValue: boolean) => {
    if (!sortable) return;
    afterSort?.(
      key,
      sort?.mode === 'asc'
        ? key === sort.key
          ? 'desc'
          : 'asc'
        : key === sort?.key
          ? 'asc'
          : 'desc'
    );
    setCurrentPage(1);
    if (!sort?.key && !sort?.mode) {
      setSort({
        key: key,
        mode: sort?.mode ? 'desc' : 'asc',
        isAbsoluteValue: isAbsoluteValue,
      });
    }
    if (sort?.mode === 'asc') {
      setSort((s) => ({
        key: key,
        mode: key === s?.key ? 'desc' : 'asc',
        isAbsoluteValue: isAbsoluteValue,
      }));
    } else if (sort?.mode === 'desc') {
      setSort((s) => ({
        key: key,
        mode: key === s?.key ? 'asc' : 'desc',
        isAbsoluteValue: isAbsoluteValue,
      }));
    }
  };
  const getClassNamesFor = (name: string) => {
    if (!sort) return;
    return sort.key === name ? sort.mode : undefined;
  };

  let mangeData: { [key: string]: any }[] | null = data;
  if (sort && !hasPagination) {
    const column = columns.find((col) => col.key === sort.key);
    if (column && column.sortFunction)
      mangeData = column.sortFunction(data, sort.mode);
    else
      mangeData = [...data].sort(
        (sort.mode === 'asc' ? sortAsc : sortDesc)(sort.key, {
          putNullAtBottom: true,
          sortByAbsValue: sort.isAbsoluteValue,
        })
      );
  }
  if (hasPagination) {
    if (sort) {
      const column = columns.find((col) => col.key === sort.key);
      if (column && column.sortFunction)
        mangeData = column
          .sortFunction(data, sort.mode)
          .slice(firstPageIndex, lastPageIndex);
      else
        mangeData = data
          ?.sort(
            (sort.mode === 'asc' ? sortAsc : sortDesc)(sort.key, {
              putNullAtBottom: true,
              sortByAbsValue: sort.isAbsoluteValue,
            })
          )
          .slice(firstPageIndex, lastPageIndex);
    }
  }

  useEffect(() => {
    onCurrentDataChange?.(mangeData);
  }, [currentPage]);
  return (
    <div id={styles['custom-table']}>
      <table
        data-testid="table"
        data-anchorcell={anchorCell}
        id={id}
        className={`${sortable ? styles['sortable-table'] : ''} ${handleRowClick ? styles['clickable'] : ''} ${styles.table} ${className ?? ''}${fixedLayout ? styles['fixed-layout'] : ''}`}
      >
        <thead>
          <tr>
            {numberRows ? (
              <th className={`${headerTextAlign ?? ''} number-header-col`}>
                {t('row')}
              </th>
            ) : null}
            {columns.map((column, idx) => {
              const renderTitle =
                typeof column.title == 'string'
                  ? t(column.title!)
                  : column.title;
              return column.sortable ? (
                <th
                  onClick={() =>
                    requestSort(column.key! as string, column.isAbsoluteValue!)
                  }
                  className={`${column.sortable ? (getClassNamesFor(column.key! as string) ?? '') : ''} ${!sort && initSort?.key === column.key ? initSort?.mode : ''} ${headerTextAlign ?? ''} ${column.headClassName ?? ''} ${column.key === sort?.key ? 'text-center' : ''}`}
                  key={column.key as string}
                  title={typeof renderTitle == 'string' ? renderTitle : ''}
                >
                  {typeof renderTitle == 'string' && column.isHeadNowrap ? (
                    <TextEllipsis children={renderTitle} />
                  ) : (
                    renderTitle
                  )}
                </th>
              ) : (
                <th
                  key={idx}
                  title={typeof renderTitle == 'string' ? renderTitle : ''}
                  className={`${headerTextAlign ?? ''} ${column.headClassName ?? ''}`}
                >
                  <span>
                    {typeof renderTitle == 'string' && column.isHeadNowrap ? (
                      <TextEllipsis children={renderTitle} />
                    ) : (
                      renderTitle
                    )}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        {loading || !mangeData || !mangeData.length ? null : (
          <tbody>
            {mangeData.map((item: any, idx: number) => {
              return (
                <tr
                  key={rowKey ? `row-${rowKey(item)}` : idx}
                  onClick={(e) =>
                    handleRowClick ? handleRowClick!(item, e)! : undefined
                  }
                >
                  {numberRows ? (
                    <td
                      key="row"
                      className={`${contentTextAlign ?? ''} number-row`}
                    >
                      {idx + 1 + (currentPage - 1) * rowsPerPage}
                    </td>
                  ) : null}
                  {columns.map((column) => (
                    <td
                      key={column.key as string}
                      className={`${column.cellClassName ?? ''} ${contentTextAlign ?? ''}`}
                    >
                      {column.render
                        ? column.render(column.key! as string, item)
                        : item[column.key!]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        )}
      </table>
      {!mangeData || !mangeData.length ? (
        <div>
          <EmptyList />
        </div>
      ) : null}
      {loading ? (
        <div className={styles['spinner-loader']}>
          <Spinner />
        </div>
      ) : null}
      {!loading && hasPagination ? (
        <Pagination
          page={currentPage}
          totalPages={Math.ceil(data?.length / rowsPerPage)}
          handlePagination={handlePages}
        />
      ) : null}
    </div>
  );
};
export default Table;
