import { convertToFaText } from 'helpers/utils/string';
import { StockItem } from 'modules/Shared/Models/Stock';
import { useMemo } from 'react';

const useSearchedStockData = (searchText: string, data: StockItem[] | null) => {
  return useMemo(() => {
    const translatedSearchText = convertToFaText(searchText);
    if (translatedSearchText) {
      return data
        ?.filter(
          (c) =>
            c.symbol
              .toLowerCase()
              .startsWith(translatedSearchText.toLowerCase()) ||
            (c.companyName &&
              c.companyName
                .toLowerCase()
                .includes(translatedSearchText.toLowerCase()))
        )
        .sort((a, b) => {
          const aSymbolExactMatch = a.symbol
            .toLowerCase()
            .startsWith(translatedSearchText.toLowerCase());
          const bSymbolExactMatch = b.symbol
            .toLowerCase()
            .startsWith(translatedSearchText.toLowerCase());

          if (aSymbolExactMatch && !bSymbolExactMatch) {
            return -1;
          } else if (!aSymbolExactMatch && bSymbolExactMatch) {
            return 1;
          } else {
            return a.companyName?.localeCompare(b.companyName);
          }
        });
    } else {
      return data?.slice(0, 7);
    }
  }, [searchText, data]);
};

export default useSearchedStockData;
