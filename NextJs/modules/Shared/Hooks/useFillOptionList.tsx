import { apiMaskAddresses } from 'config/api/addresses';
import { useContext } from 'react';
import Context from '../Context';
import { OptionItem } from '../Models/option';
import useApi from './useApi';

const useFillOptionList = () => {
  const { option, setOptionList} = useContext(Context);
  const [getItems, loading, res] = useApi<OptionItem[]>({
    onSuccess(res) {
      setOptionList({
        data: res,
        loading: false,
      });
    },
  });
  const getIndustry = () => {
    if (!option?.data || option?.data.length === 0) {
      setOptionList({
        data: [],
        loading: true,
      });
      getItems.get(apiMaskAddresses.optionSearch);
    }
  };
  return getIndustry;
};
export default useFillOptionList;
