import { apiMaskAddresses } from 'config/api/addresses';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import context from 'modules/Fund/Compare/Context/CompareContext';
import useApi from 'modules/Shared/Hooks/useApi';
import { useRouter } from 'next/router';
import { useContext, useEffect } from 'react';
import {
  FundCompareTopFiveIndustries,
  TopIndustriesResult,
} from '../Models/index';
const useTopFiveIndustries = (): [boolean, null | TopIndustriesResult] => {
  const router = useRouter();
  const ctx = useContext(context);
  const [call, loading, result] = useApi<
    FundCompareTopFiveIndustries,
    TopIndustriesResult
  >({
    initLoading: true,
    mapper: (data): TopIndustriesResult => {
      return data
        ? Object.keys(data).reduce(
            (acc: TopIndustriesResult, nc) => {
              for (let rec of data[nc].fundIndustryStructureList) {
                let key = rec.key;
                let item = acc.items.find((x) => x.key === key);
                if (item) item.values[nc] = rec.value;
                else
                  acc.items.push({
                    title: rec.title,
                    values:
                      ctx?.fundsInfo.reduce((acc, x) => {
                        if (x.nationalCode === nc)
                          return { ...acc, [nc]: rec.value };
                        else return { ...acc, [x.nationalCode]: null };
                      }, {}) ?? {},
                    key: rec.key,
                  });
              }
              if (data[nc].date) acc.dates.push(data[nc].date);
              return acc;
            },
            {
              items: [],
              dates: [],
            }
          )
        : {
            items: [],
            dates: [],
          };
    },
  });
  useEffect(() => {
    if (!ctx?.fundsInfo.length) return;
    call.get(
      `${apiMaskAddresses.fundCompareTopFiveIndustries}?${convertArrayToQueryString(ctx?.fundsInfo, 'nationalCode')}`,
      {
        cachingLifeTimeInSeconds: 0,
      }
    );
  }, [router.query.nationalCode, ctx?.fundsInfo]);
  return [loading, result as null | TopIndustriesResult];
};
export default useTopFiveIndustries;
