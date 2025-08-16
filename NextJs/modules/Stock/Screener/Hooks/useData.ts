import useApi from 'modules/Shared/Hooks/useApi';
import { TColumn, TScreenerDataItem } from 'modules/Shared/Models/Screener';

interface IUserScreenerDataMapper {
  data: {
    [key: string]: string;
  }[];
  columns: TColumn[];
}

interface IMappedRecord {
  [key: string]: string | number | null;
}

const useScreenerDataMapper = (address: string, columns: TColumn[]) => {
  const [_, loading, rows] = useApi<TScreenerDataItem[], any[]>({
    autoGetUrl: address,
    cachingLifeTimeInSeconds: 60,
    mapper: (data) => {
      const rawData = data ?? [];
      const records: IMappedRecord[] = [];
      const columnsName =
        columns.reduce(
          (acc: { [key: string]: string }, x: TColumn) => ({
            ...acc,
            [x.id]: x.name,
          }),
          {}
        ) ?? {};

      for (const x of rawData) {
        records.push(
          Object.keys(columnsName).reduce((acc, id) => {
            return {
              ...acc,
              [columnsName[parseInt(id)]]: x?.[id] ?? null,
            };
          }, {} as IMappedRecord)
        );
      }
      return records;
    },
  });
  return {
    loading,
    rows: (rows ?? []) as any[],
  };

  // const mappedData = useMemo(() => {
  //   const rawData = data ?? [];
  //   const records: IMappedRecord[] = [];
  //   const columnsName =
  //     columns.reduce((acc: { [key: string]: string }, x: TColumn) => ({ ...acc, [x.id]: x.name }), {}) ?? {};

  //   for (const x of rawData) {
  //     records.push(
  //       Object.keys(columnsName).reduce((acc, id) => {
  //         return {
  //           ...acc,
  //           [columnsName[parseInt(id)]]: x?.[id] ?? null,
  //         };
  //       }, {} as IMappedRecord)
  //     );
  //   }
  //   return records;
  // }, [data, columns]);

  // return mappedData;
};

export default useScreenerDataMapper;
