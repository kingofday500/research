import Title from 'modules/Shared/Components/Title';
import CashFlow from './CashFlow';
import CashFlowMobile from './CashFlow.mobile';
import styles from 'public/styles/app/market-overview/index.module.scss';

const CashFlowSection = () => {
  return (
    <section id="cash-flow-overview" className={styles.titleWrapper}>
      <Title size={'extra-large'}>{'moneyFlow'}</Title>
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
