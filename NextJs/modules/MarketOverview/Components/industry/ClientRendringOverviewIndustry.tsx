import useClientRenderingOverviewIndustry from "modules/MarketOverview/Hooks/useClientRenderingOverviewIndustry";
import FinancialRatio from "./FinancialRatio";
import RealTransactions from "./RealTransactions";
import styles from 'public/styles/app/market-overview/index.module.scss';

const ClientRenderingOverviewIndustry = () => {
    const { refTargetElement, data, loading} = useClientRenderingOverviewIndustry();
    return (
      <div ref={refTargetElement} className={styles.industryTab}>
        <RealTransactions transactionData={data!} isLoading={loading}/>
        <FinancialRatio financialData={data!} />
      </div>
    );
  };
  
  export default ClientRenderingOverviewIndustry;