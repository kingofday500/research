import { mergeClass } from 'helpers/utils/string';
import BestInMarket from 'modules/MarketOverview/Components/industry/BestInMarketSection/BestInMarket';
import BestInMarketMobile from 'modules/MarketOverview/Components/industry/BestInMarketSection/BestInMarket.mobile';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
const BestInMarketSection = () => {
  return (
    <div id="best-in-market-section" className={styles.titleWrapper}>
      <Title size="extra-large" mobileSize="medium">
        {'bestInMarket'}
      </Title>
      <div className="only-desktop">
        <BestInMarket />
      </div>
      <div className="only-mobile">
        <BestInMarketMobile />
      </div>
    </div>
  );
};

export default BestInMarketSection;
