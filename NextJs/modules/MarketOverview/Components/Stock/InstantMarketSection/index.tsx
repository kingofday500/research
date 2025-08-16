import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import TotalTradeValueBox from '../TradeValueHistory/TotalTradeValueBox';
import InstantMarketOverview from './InstantMarketOverview';
import InstantMarketOverviewMobile from './InstantMarketOverview.mobile';

const InstantMarketSection = () => {
  return (
    <section id="first-section-overView">
      <div className="only-desktop">
        <InstantMarketOverview />
      </div>
      <div className="only-mobile">
        <InstantMarketOverviewMobile />
      </div>
      {isFeatureConfirmed(featuresEnum.overview_trade_value_history) ? (
        <TotalTradeValueBox />
      ) : null}
    </section>
  );
};

export default InstantMarketSection;
