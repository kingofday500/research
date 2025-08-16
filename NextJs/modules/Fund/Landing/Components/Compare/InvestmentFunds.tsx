import Context from 'modules/Fund/Landing/Context';
import InvestmentFundsCard from 'modules/Shared/Components/InvestmentFundsCard';
import { useContext } from 'react';

const InvestmentFunds = () => {
  const ctx = useContext(Context);
  return <InvestmentFundsCard data={ctx?.agahFunds ?? []} />;
};

export default InvestmentFunds;
