import { useContext } from 'react';
import { navigateToFundScreener } from 'config/routes';
import More from 'modules/Shared/Components/More';
import styles from 'public/styles/app/home2/funds-investment.module.scss';
import { useTopOnes } from '../../../Hooks/FundsInvestment/useTopOnes';
import { TopFunds } from '../../Shared/TopFunds';
import { FundsInvestmentContext } from 'modules/Home2/Context/FundsInvestment';

const TopOnes = () => {
  const { data, loading } = useContext(FundsInvestmentContext);
  const {
    activeTab,
    columns,
    push,
    handleFilterNavigate,
    setActiveTab,
    tabs,
    handleRowClick,
  } = useTopOnes(data);
  return (
    <>
      <TopFunds
        loading={loading}
        columns={columns}
        tabs={tabs}
        handleRowClick={handleRowClick}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <More
        className={styles.moreButton}
        onClick={() => {
          push(
            navigateToFundScreener({
              filters: [handleFilterNavigate(activeTab)],
              sort: { type: 'desc', id: '8' },
              groupId: 2,
              isEtfScreener: true,
            })
          );
        }}
        target={'_self'}
      />
    </>
  );
};
export default TopOnes;
