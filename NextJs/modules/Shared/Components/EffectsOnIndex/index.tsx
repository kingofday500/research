import { Tab, Tabs } from 'react-kod';
import { EffectOnIndex } from 'modules/Shared/Models';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ItemsList from './ItemsList';

type Props = {
  data: {
    topIndexAffectsFaraBourse: EffectOnIndex[] | null;
    topIndexAffectsBourse: EffectOnIndex[] | null;
  };
  setActiveTab?: (tab: string) => void;
};

const EffectsOnIndex = ({ data, setActiveTab }: Props) => {
  const { t } = useTranslation();
  const [activeTabValue, setActiveTabValue] = useState('bourse');
  const handleTabChange = (v: string) => {
    setActiveTab?.(v);
    setActiveTabValue(v);
  };
  return (
    <div id="effect-on-index">
      <Tabs
        variant="pill"
        activeTab={activeTabValue}
        onChange={handleTabChange}
      >
        <Tab key="bourse" title={t('bourse')} tabKey='bourse'>
          <ItemsList data={data.topIndexAffectsBourse ?? []} />
        </Tab>
        <Tab key="otc" title={t('otcStock')} tabKey='otc'>
          <ItemsList data={data.topIndexAffectsFaraBourse ?? []} />
        </Tab>
      </Tabs>
    </div>
  );
};
export default EffectsOnIndex;
