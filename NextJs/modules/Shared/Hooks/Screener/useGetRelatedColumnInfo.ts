import { TColumn } from 'modules/Shared/Models/Screener';

const useGetRelatedColumnInfo = (
  columns: TColumn[],
  columnToFind?: TColumn
) => {
  return <T>(
    idx: number,
    record: any
  ): {
    column: TColumn;
    value: T | undefined;
  } | null => {
    if (!columnToFind || !record) return null;
    if (
      columnToFind &&
      (columnToFind.dataTypeParams?.length ?? 1) - 1 >= idx &&
      columnToFind.dataTypeParams?.[idx] !== null
    ) {
      const col = columns.find(
        (x) => x.id === columnToFind.dataTypeParams?.[idx]
      );
      if (col && record.hasOwnProperty(col.name))
        return {
          column: col,
          value: record[col.name] as T,
        };
    }
    return null;
  };
};
export default useGetRelatedColumnInfo;
