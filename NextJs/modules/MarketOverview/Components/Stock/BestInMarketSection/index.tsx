import BestInMarket from 'modules/MarketOverview/Components/Stock/BestInMarketSection/BestInMarket';
import BestInMarketMobile from 'modules/MarketOverview/Components/Stock/BestInMarketSection/BestInMarket.mobile';
import Title from 'modules/Shared/Components/Title';

const BestInMarketSection = () => {
  return (
    <div id="best-in-market-section">
      <Title
        size="extra-large"
        mobileSize="medium"
        style={{ marginBottom: ' 0.625rem' }}
      >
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
