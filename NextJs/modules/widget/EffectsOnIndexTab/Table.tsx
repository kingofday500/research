// Table.tsx
import { sortAsc, sortDesc } from "helpers/utils/sort";
import { ReactNode, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pagination, Spinner } from "react-kod";
import styles from "public/styles/app/shared/table.module.scss";

import { useEffectsConfig } from "modules/widget/EffectsOnIndexTab/EffectsConfigContext";
import TextEllipsis from "modules/Shared/Components/TextEllipsis";
import EmptyList from "modules/Shared/Components/EmptyList";

interface InitSortProps {
  key: string;
  mode: "asc" | "desc";
  isAbsoluteValue?: boolean;
}

export type TableColumns<T> = {
  key?: keyof T;
  title: ReactNode;
  isHeadNowrap?: boolean;
  sortable?: boolean;
  isAbsoluteValue?: boolean;
  headClassName?: string;
  cellClassName?: string;
  render?: (key: string, record: T) => ReactNode;
  sortFunction?: (data: T[] | null, sortMode: "asc" | "desc") => T[];
};

type Props<T> = {
  id?: string;
  columns: TableColumns<T>[];
  data: T[];
  sortable?: boolean;
  headerTextAlign?: "right" | "center" | "left";
  contentTextAlign?: "right" | "center" | "left";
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
  afterSort?: (key: string, mode: "asc" | "desc") => void;
  onCurrentDataChange?: (data: T[]) => void;
};

const Table = <T extends Record<string, any>>({
  id,
  columns,
  data,
  sortable: propSortable,
  headerTextAlign: propHeaderTextAlign,
  contentTextAlign: propContentTextAlign,
  className,
  hasPagination: propHasPagination,
  fixedLayout,
  initSort,
  numberRows,
  rowsPerPage: propRowsPerPage = 50,
  loading,
  handleRowClick,
  rowKey,
  afterSort,
  onCurrentDataChange,
  anchorCell = false,
}: Props<T>) => {
  const { t } = useTranslation();
  const config = useEffectsConfig();

  const sortable = propSortable ?? config.sortable ?? true;
  const headerTextAlign = propHeaderTextAlign ?? config.headerTextAlign ?? "right";
  const contentTextAlign = propContentTextAlign ?? config.contentTextAlign ?? "right";
  const hasPagination = propHasPagination ?? config.hasPagination ?? true;
  const rowsPerPage = propRowsPerPage ?? config.rowsPerPage ?? 50;

  const [sort, setSort] = useState<{
    key: string;
    mode: "asc" | "desc";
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
  const firstPageIndex = (currentPage - 1) * rowsPerPage;
  const lastPageIndex = firstPageIndex + rowsPerPage;

  const handlePages = (updatedPage: number) => setCurrentPage(updatedPage);

  const requestSort = (key: string, isAbsoluteValue: boolean) => {
    if (!sortable) return; // اگر sortable غیرفعال باشه، مرتب‌سازی غیرفعال می‌شه
    const newMode =
      sort?.mode === "asc"
        ? key === sort.key
          ? "desc"
          : "asc"
        : key === sort?.key
        ? "asc"
        : "desc";
    afterSort?.(key, newMode);
    setCurrentPage(1);
    setSort({
      key,
      mode: newMode,
      isAbsoluteValue,
    });
  };

  const getClassNamesFor = (name: string) => {
    if (!sort) return;
    return sort.key === name ? sort.mode : undefined;
  };

  let mangeData: T[] | null = data;
  if (sort && sortable) {
    const column = columns.find((col) => col.key === sort.key);
    if (column && column.sortFunction) {
      mangeData = column.sortFunction(data, sort.mode) || [];
    } else {
      mangeData = [...data].sort(
        (sort.mode === "asc" ? sortAsc : sortDesc)(sort.key, {
          putNullAtBottom: true,
          sortByAbsValue: sort.isAbsoluteValue,
        })
      );
    }
  }

  if (hasPagination) {
    mangeData = mangeData?.slice(firstPageIndex, lastPageIndex) || [];
  }

  useEffect(() => {
    onCurrentDataChange?.(mangeData || []);
  }, [mangeData, onCurrentDataChange]);

  return (
    <div id={styles["custom-table"]}>
      <table
        data-anchorcell={anchorCell}
        id={id}
        className={`${sortable ? styles["sortable-table"] : ""} ${
          handleRowClick ? styles["clickable"] : ""
        } ${styles.table} ${className ?? ""}${
          fixedLayout ? styles["fixed-layout"] : ""
        }`}
        style={{
          color: config.textColor,
          fontSize: config.fontSize ? `${config.fontSize}px` : undefined,
          backgroundColor: config.backgroundColor,
        }}
      >
        <thead>
          <tr>
            {numberRows ? (
              <th className={`${headerTextAlign} number-header-col`}>
                {t("row")}
              </th>
            ) : null}
            {columns.map((column, idx) => {
              const renderTitle =
                typeof column.title === "string" ? t(column.title) : column.title;
              // فقط اگه sortable فعال باشه و ستون هم sortable باشه، قابلیت مرتب‌سازی رو فعال می‌کنیم
              const isSortable = sortable && (column.sortable ?? true);
              return isSortable ? (
                <th
                  onClick={() =>
                    column.key &&
                    requestSort(column.key as string, column.isAbsoluteValue ?? false)
                  }
                  className={`${isSortable ? (getClassNamesFor(column.key! as string) ?? "") : ""} ${
                    !sort && initSort?.key === column.key ? initSort?.mode : ""
                  } ${headerTextAlign} ${column.headClassName ?? ""} ${
                    column.key === sort?.key ? "text-center" : ""
                  }`}
                  key={column.key as string}
                  title={typeof renderTitle === "string" ? renderTitle : ""}
                >
                  {typeof renderTitle === "string" && column.isHeadNowrap ? (
                    <TextEllipsis children={renderTitle} />
                  ) : (
                    renderTitle
                  )}
                </th>
              ) : (
                <th
                  key={idx}
                  title={typeof renderTitle === "string" ? renderTitle : ""}
                  className={`${headerTextAlign} ${column.headClassName ?? ""}`}
                >
                  <span>
                    {typeof renderTitle === "string" && column.isHeadNowrap ? (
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
            {mangeData.map((item, idx) => (
              <tr
                key={rowKey ? `row-${rowKey(item)}` : idx}
                onClick={(e) => (handleRowClick ? handleRowClick(item, e) : undefined)}
              >
                {numberRows ? (
                  <td key="row" className={`${contentTextAlign} number-row`}>
                    {idx + 1 + (currentPage - 1) * rowsPerPage}
                  </td>
                ) : null}
                {columns.map((column) => (
                  <td
                    key={column.key as string}
                    className={`${column.cellClassName ?? ""} ${contentTextAlign}`}
                  >
                    {column.render && column.key
                      ? column.render(column.key as string, item)
                      : column.key
                      ? String(item[column.key] ?? "")
                      : null}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        )}
      </table>
      {!mangeData || !mangeData.length ? (
        <div>
          <EmptyList />
        </div>
      ) : null}
      {loading ? (
        <div className={styles["spinner-loader"]}>
          <Spinner />
        </div>
      ) : null}
      {!loading && hasPagination && mangeData ? (
        <Pagination
          page={currentPage}
          totalPages={Math.ceil(data.length / rowsPerPage)}
          handlePagination={handlePages}
        />
      ) : null}
    </div>
  );
};

export default Table;