import { mergeClass } from 'helpers/utils/string';
import CashFlow from 'modules/MarketOverview/Components/industry/CashFlowSection/CashFlow';
import CashFlowMobile from 'modules/MarketOverview/Components/industry/CashFlowSection/CashFlow.mobile';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
const CashFlowSection = () => {
  return (
    <section id="cashflow-overview" className={styles.titleWrapper}>
      <Title size="extra-large" mobileSize="medium">
        {'moneyFlow'}
      </Title>
      <div className="only-desktop">
        <CashFlow />
      </div>
      <div className="only-mobile">
        <CashFlowMobile />
      </div>
    </section>
  );
};

export default CashFlowSection;
