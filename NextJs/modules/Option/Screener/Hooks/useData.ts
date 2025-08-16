import useApi from 'modules/Shared/Hooks/useApi';
const useData = (address: string, columns: string[]) => {
  const [_, loading, rows] = useApi<unknown[][], any[]>({
    autoGetUrl: address,
    cachingLifeTimeInSeconds: 60,
    mapper: (data) => {
      const rawData = data ?? [];
      const records: {
        [key: string]: unknown;
      }[] = [];
      for (const x of rawData) {
        records.push(
          columns.reduce((acc: { [key: string]: unknown }, name,idx) => {
            return {
              ...acc,
              [name]: x?.[idx] ?? null,
            };
          }, {})
        );
      }
      return records;
    },
  });
  return {
    loading,
    rows: (rows ?? []) as any[],
  };
};
export default useData;
