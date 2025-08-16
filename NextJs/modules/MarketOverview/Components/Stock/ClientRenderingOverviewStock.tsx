import Disclosures from 'modules/MarketOverview/Components/Stock/Disclosures';
import RealTransactions from 'modules/MarketOverview/Components/Stock/RealTransactions';
import UpcomingEvent from 'modules/MarketOverview/Components/Stock/UpcomingEvent';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import QueuesSellAndBuy from 'modules/MarketOverview/Components/Stock/QueuesSellAndBuy';
import useClientRenderingOverviewStock from 'modules/MarketOverview/Hooks/useClientRenderingOverviewStock';
import styles from 'public/styles/app/market-overview/index.module.scss';

const ClientRenderingOverviewStock = () => {
  const { refTargetElement, data, loading } = useClientRenderingOverviewStock();

  return (
    <div ref={refTargetElement} className={styles.stockTab}>
      <RealTransactions
        transactionData={data!}
        isTransactionDataLoading={loading}
      />
      <QueuesSellAndBuy isPreOpening={data?.isPreOpening} />
      <UpcomingEvent upComingEvent={data?.upComingEvent!} />
      <Disclosures disclosureEvents={data?.disclosureEvents!} />
    </div>
  );
};

export default ClientRenderingOverviewStock;
