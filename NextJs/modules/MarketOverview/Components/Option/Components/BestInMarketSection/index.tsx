import BestInMarketMobile from 'modules/MarketOverview/Components/Funds/BestInMarketSection/BestInMarket.mobile';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import useBestInMaketData from '../../Hooks/useBestInMaketData';
import BestInMarket from './BestInMarket';

const BestInMarketSection = () => {
    const {refTargetElement,data, loading } = useBestInMaketData();

  return (
    <div
      ref={refTargetElement}
      id="bestInMarketOptionSection"
      className={styles.titleWrapper}
    >
      <Title size="extra-large" mobileSize="medium">
        {'bestInMarketOption'}
      </Title>
      <div className="only-desktop">
        <BestInMarket loading={loading} data={data} />
      </div>
      <div className="only-mobile">
        <BestInMarketMobile />
      </div>
    </div>
  );
};

export default BestInMarketSection;
