import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import styles from 'public/styles/app/shared/progress-table.module.scss';
import { CSSProperties, ReactNode, useLayoutEffect, useState } from 'react';
export interface IDataItem {
  percentage: number;
  rowPlace: number;
  disable: boolean;
  // [key: string]: unknown
}

export type ColumnProgressTable<T> = {
  key: keyof T;
  label: string;
  secondLabel?: string;
  render: (row: T, index: number) => ReactNode;
};


type Props<T> = {
  dataAndColumns: { column: ColumnProgressTable<T>[]; data: T[] }[];
};


const ProgressTable = <T extends IDataItem>({
  dataAndColumns,
}: Props<T>) => {
  const [heightRow, setHeightRow] = useState(51);

  const calculatePositionRow = (rowPlace: number, index: number) => {
    return (rowPlace - index) * heightRow - heightRow;
  };


  useLayoutEffect(() => {
    if (!detectingIsMobile()) setHeightRow(63);
  }, [])
  return (
    <div className={styles.wrapper_table_progress}>
      {dataAndColumns?.map((tableItem, tableIndex) => (
        <table className={styles['table-progress']} key={tableIndex}>
          <thead>
            <tr>
              {(tableIndex === 1
                ? tableItem.column
                : tableItem.column.reverse()
              )?.map((column) => (
                <th key={column.key as string}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableItem.data.map((row, index) => (
              <tr
                className={
                  tableIndex === 0
                    ? styles.first_progress
                    : styles.second_progress
                }
                key={index}
                style={
                  {
                    '--width-progress': `${row.percentage}%`,
                    '--color-row': row.disable
                      ? 'var(--disabledText)'
                      : tableIndex === 0
                        ? 'var(--green)'
                        : 'var(--red)',
                    '--height-row': `${heightRow}px`,
                    transform: `translateY(${calculatePositionRow(row.rowPlace, index)}px)`,
                  } as CSSProperties
                }
              >
                {tableItem.column?.map((column) => (
                  <td key={column.key as string}>
                    {column.render
                      ? column.render(row, index + 1)
                      : (row[column.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
};

export default ProgressTable;
