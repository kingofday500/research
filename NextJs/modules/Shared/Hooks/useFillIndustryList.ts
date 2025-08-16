import { apiMaskAddresses } from 'config/api/addresses';
import { useContext } from 'react';
import Context from '../Context';
import { IndustryItem } from '../Models/Industry';
import useApi from './useApi';

const useFillIndustryList = () => {
  const { industry, setIndustryList } = useContext(Context);
  const [getItems, loading, res] = useApi<IndustryItem[]>({
    onSuccess(res) {
      setIndustryList({
        data: res,
        loading: false,
      });
    },
  });
  const getIndustry = () => {
      if (!industry?.data || industry?.data.length === 0) {
            setIndustryList({
                  data: [],
                  loading: true,
                });
              getItems.get(apiMaskAddresses.industrySearch);
    }
  };
  return getIndustry;
};
export default useFillIndustryList;
