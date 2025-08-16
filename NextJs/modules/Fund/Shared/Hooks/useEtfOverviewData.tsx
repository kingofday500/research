import { apiMaskAddresses } from 'config/api/addresses';
import { convertToRealId } from 'helpers/utils/queryString';
import useApi from 'modules/Shared/Hooks/useApi';
import { TOverView } from 'modules/Shared/Models';
import { useEffect } from 'react';

const useEtfOverviewData = (nationalCode: string | undefined) => {

  const [call, loading, res] = useApi<TOverView>({});
  useEffect(() => {
    call.get(
      `${apiMaskAddresses.fundDetailsEtfOverViewData}?nationalCode=${convertToRealId(nationalCode as string)}`
    );
  }, []);
  return {
    loading,
    data: res,
  };
};

export default useEtfOverviewData;
