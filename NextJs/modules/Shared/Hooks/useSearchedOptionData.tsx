import { convertToFaText } from 'helpers/utils/string';
import { useMemo } from 'react';
import { OptionItem } from '../Models/option';

const useSearchedOptionData = (
  searchText: string,
  data: OptionItem[] | null
) => {
  return useMemo(() => {
    const translatedSearchText = convertToFaText(searchText);
    if (translatedSearchText) {
      return data
        ?.filter(
          (c) =>
            c.name
              .toLowerCase()
              .startsWith(translatedSearchText.toLowerCase()) ||
            (c.company &&
              c.company
                .toLowerCase()
                .includes(translatedSearchText.toLowerCase()))
        )
        .sort((a, b) => {
          const aSymbolExactMatch = a.name
            .toLowerCase()
            .startsWith(translatedSearchText.toLowerCase());
          const bSymbolExactMatch = b.name
            .toLowerCase()
            .startsWith(translatedSearchText.toLowerCase());

          if (aSymbolExactMatch && !bSymbolExactMatch) {
            return -1;
          } else if (!aSymbolExactMatch && bSymbolExactMatch) {
            return 1;
          } else {
            return a.company?.localeCompare(b.company);
          }
        });
    } else {
      return data?.slice(0, 7);
    }
  }, [searchText, data]);
};

export default useSearchedOptionData;
