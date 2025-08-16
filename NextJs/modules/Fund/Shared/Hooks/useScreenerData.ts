import config from 'config';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import useApi from 'modules/Shared/Hooks/useApi';
import { TColumn, TScreenerDataItem } from 'modules/Shared/Models/Screener';
import { useTranslation } from 'react-i18next';
const useScreenerData = (address: string, columns: TColumn[]) => {
  const { t } = useTranslation();
  const [_, loading, rows] = useApi<TScreenerDataItem[], any[]>({
    autoGetUrl: address,
    cachingLifeTimeInSeconds: 60,
    mapper: (data) => {
      const rawData = data ?? [];
      const columnsName: { [key: number]: any } =
        columns.reduce(
          (acc: any, x: any) => ({ ...acc, [x.id]: x.name }),
          {}
        ) ?? {};
      const forAgahId = Object.keys(columnsName).find(
        (k) => columnsName[parseInt(k)] === config.fundscreenerColumns.forAgah
      );
      const forAgah = [
        {
          name: config.fundscreenerColumns.forAgahGroup,
          [config.fundscreenerColumns.forAgahGroup]: true,
          label: `${t(detectingIsMobile() ? 'agah' : 'agahFunds')} (${rawData.filter((rec) => rec[forAgahId as keyof typeof rec] === true).length})`,
          value: true,
          [config.fundscreenerColumns.name]: 'none',
          [config.fundscreenerColumns.forAgah]: 'none',
          [config.fundscreenerColumns.isBookmarked]: 'none',
        },
      ];
      const forAll = [
        {
          name: config.fundscreenerColumns.forAgahGroup,
          [config.fundscreenerColumns.forAgahGroup]: true,
          label: `${t(detectingIsMobile() ? 'all' : 'allFunds')} (${rawData.filter((rec) => rec[forAgahId as keyof typeof rec] === false).length})`,
          value: false,
          [config.fundscreenerColumns.forAgah]: 'none',
          [config.fundscreenerColumns.name]: 'none',
          [config.fundscreenerColumns.isBookmarked]: 'none',
        },
      ];
      for (const x of rawData) {
        const record = Object.keys(columnsName).reduce((acc, id) => {
          return {
            ...acc,
            [columnsName[parseInt(id)]]: x?.[id] ?? null,
          };
        }, {}) as any;
        if (record[config.fundscreenerColumns.forAgah]) {
          record[config.fundscreenerColumns.forAgah] = 'true';
          forAgah.push(record);
        }
        forAll.push({
          ...record,
          [config.fundscreenerColumns.forAgah]: 'false',
        });
      }
      return forAgah.concat(forAll) as any[];
    },
  });
  return {
    loading,
    rows: (rows ?? []) as any[],
  };
};
export default useScreenerData;
