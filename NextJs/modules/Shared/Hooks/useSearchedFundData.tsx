import { convertToFaText } from 'helpers/utils/string';
import { FundItem } from 'modules/Shared/Models/Fund';
import { useMemo } from 'react';

const useSearchedFundData = (searchText: string, data: FundItem[] | null) => {
  return useMemo(() => {
    const translatedSearchText =
      convertToFaText(searchText)?.toLocaleLowerCase();
    if (translatedSearchText) {
      let res = data?.map((c) => {
        const symbol = c.symbol?.toLowerCase();
        const name = c.name?.toLowerCase();
        return {
          c,
          sum:
            symbol == translatedSearchText
              ? 6
              : symbol?.startsWith(translatedSearchText)
                ? 5
                : symbol?.includes(translatedSearchText)
                  ? 3
                  : name == translatedSearchText
                    ? 4
                    : name?.startsWith(translatedSearchText)
                      ? 2
                      : name?.includes(translatedSearchText)
                        ? 1
                        : 0,
        };
      });
      return res
        ?.filter((item) => item.sum > 0)
        .sort((a, b) => -a.sum + b.sum)
        .map((c) => c.c);
    } else {
      return data?.filter((c) => c.belongToAgah);
    }
  }, [searchText, data]);
};

export default useSearchedFundData;
