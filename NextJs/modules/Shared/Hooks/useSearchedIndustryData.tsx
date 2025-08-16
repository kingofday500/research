import { convertToFaText } from 'helpers/utils/string';
import { useMemo } from 'react';
import { IndustryItem } from '../Models/Industry';

const useSearchedIndustryData = (
  searchText: string,
  data: IndustryItem[] | null
) => {
  return useMemo(() => {
    const translatedSearchText = convertToFaText(searchText);
    if (translatedSearchText) {
      return data
        ?.filter((c) =>
          c.name.toLowerCase().startsWith(translatedSearchText.toLowerCase())
        )
        .sort((a, b) => {
          const aMatch = a.name
            .toLowerCase()
            .startsWith(translatedSearchText.toLowerCase());
          const bMatch = b.name
            .toLowerCase()
            .startsWith(translatedSearchText.toLowerCase());

          if (aMatch && !bMatch) return -1;
          if (!aMatch && bMatch) return 1;
          return 0; // <-- added fallback
        });
    } else {
      return data?.slice(0, 7);
    }
  }, [searchText, data]);
};

export default useSearchedIndustryData;
