import config from 'config';
import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import { useFiltering } from 'modules/Shared/Hooks/useFiltering';
import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import { TColumn } from 'modules/Shared/Models/Screener';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const useRecordCounts = (props: {
  preDefinedValues: TPreDefinedValue[];
  columns: TColumn[];
}): [loading: boolean, count: number] => {
  const { t } = useTranslation();
  const [count, setCount] = useState(0);
  const [_, loading, records] = useApi<any[],any[]>({
    autoGetUrl:apiMaskAddresses.fundScreenerMutualData,
    mapper(data) {
      const rawData = data ?? [];
      const columnsName: { [key: number]: any } =
        props.columns.reduce(
          (acc: any, x: any) => ({ ...acc, [x.id]: x.name }),
          {}
        ) ?? {};
      let forAgahId = Object.keys(columnsName).find(
        (k) => columnsName[parseInt(k)] === config.fundscreenerColumns.forAgah
      );
      let forAgah: any[] = [
        {
          name: config.fundscreenerColumns.forAgahGroup,
          [config.fundscreenerColumns.forAgahGroup]: true,
          label: `${t('agahFunds')} (${rawData.filter((rec: any) => rec[forAgahId as keyof typeof rec] === true).length})`,
          value: true,
          [config.fundscreenerColumns.name]: 'none',
          [config.fundscreenerColumns.forAgah]: 'none',
          [config.fundscreenerColumns.isBookmarked]: 'none',
        },
      ];
      let forAll: any[] = [
        {
          name: config.fundscreenerColumns.forAgahGroup,
          [config.fundscreenerColumns.forAgahGroup]: true,
          label: `${t('allFunds')} (${rawData.filter((rec: any) => rec[forAgahId as keyof typeof rec] === false).length})`,
          value: false,
          [config.fundscreenerColumns.forAgah]: 'none',
          [config.fundscreenerColumns.name]: 'none',
          [config.fundscreenerColumns.isBookmarked]: 'none',
        },
      ];
      for (let x of rawData) {
        let record: any = Object.keys(columnsName).reduce((acc, id) => {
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
      return forAgah.concat(forAll);
    },
    onSuccess(res) {
      setCount(res?.length ?? 0);
    },
  });
  const filter = useFiltering({
    columns: props.columns ?? [],
    recordIdProp: config.fundscreenerColumns.nationalCode,
  });
  useEffect(() => {
    setCount(
      filter({
        records:
        records?? [],
        filters: props.preDefinedValues,
      })
        .filter((x) => !!x[config.fundscreenerColumns.nationalCode])
        .reduce(
          (acc, rec) =>
            acc.includes(rec[config.fundscreenerColumns.nationalCode])
              ? acc
              : [...acc, rec[config.fundscreenerColumns.nationalCode]],
          []
        ).length
    );
  }, [props.preDefinedValues]);
  return [loading, count];
};
export default useRecordCounts;
