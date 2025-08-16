import useApi from "modules/Shared/Hooks/useApi";
import useIntersectionObserver from "modules/Shared/Hooks/useIntersectionObserver";
import { IOverViewIndustryAdditonal } from "../models";
import { useEffect } from "react";
import { apiMaskAddresses } from "config/api/addresses";

const useClientRenderingOverviewIndustry = () => {
    const { ref, isIntersecting } = useIntersectionObserver({
      options: {
        offset: '20px 0px 0px 0px',
      },
    });
    const [http, loading, res] = useApi<IOverViewIndustryAdditonal>({});
    useEffect(() => {
      if (isIntersecting && !res) {
        http.get(`${apiMaskAddresses.marketIndustryOverviewAdditional}`);
      }
    }, [isIntersecting]);
    return {
      loading,
      refTargetElement: ref,
      data: res,
    };
  };
  
  export default useClientRenderingOverviewIndustry;