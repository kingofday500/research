import { navigateToMarketInfo } from 'config/routes';
import { ctxStocks } from 'modules/MarketOverview/Context';
import EffectsOnIndex from 'modules/Shared/Components/EffectsOnIndex';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext, useState } from 'react';
import { Card } from 'react-kod';

const IndexImpact = () => {
  const ctx = useContext(ctxStocks);
  const [activeTab, setActiveTab] = useState('bourse');
  const handleAvtiveTab = (v: string) => {
    setActiveTab(v);
  };
  return (
    <Card
      className={styles.marketEffectIndex}
      title={<Title as="span" children="effectOnIndex" />}
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'stocks',
            category: 'effectOnIndex',
            col: 'affect',
            sort: activeTab === 'bourse' ? 'desc' : 'asc',
          })}
        />
      }
    >
      <EffectsOnIndex
        data={{
          topIndexAffectsBourse: ctx && ctx?.bourseIndexAffects,
          topIndexAffectsFaraBourse: ctx && ctx?.faraBourseIndexAffects,
        }}
        setActiveTab={handleAvtiveTab}
      />
    </Card>
  );
};

export default IndexImpact;
