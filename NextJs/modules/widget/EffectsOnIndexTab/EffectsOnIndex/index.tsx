// EffectsOnIndex.tsx
import { EffectOnIndex } from 'modules/Shared/Models';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs } from 'react-kod';
import ItemsList from './ItemsList';
import { useEffectsConfig } from '../EffectsConfigContext';

type Props = {
  data: {
    topIndexAffectsFaraBourse: EffectOnIndex[] | null | undefined;
    topIndexAffectsBourse: EffectOnIndex[] | null | undefined;
  };
  setActiveTab?: (tab: string) => void;
};

const EffectsOnIndex = ({ data, setActiveTab }: Props) => {
  const { t } = useTranslation();
  const config = useEffectsConfig();
  const [activeTabValue, setActiveTabValue] = useState(
    config.visibleTabs[0] || 'bourse'
  );

  const handleTabChange = (v: string) => {
    setActiveTab?.(v);
    setActiveTabValue(v as 'bourse' | 'otc');
  };

  const tabs = [
    {
      key: 'bourse',
      title: t('bourse'),
      data: data.topIndexAffectsBourse ?? [],
    },
    {
      key: 'otc',
      title: t('otcStock'),
      data: data.topIndexAffectsFaraBourse ?? [],
    },
  ].filter((tab) => config.visibleTabs.includes(tab.key as 'bourse' | 'otc'));

  return (
    <div id="effect-on-index">
      <Tabs
        variant="pill"
        activeTab={activeTabValue}
        onChange={handleTabChange}
      >
        {tabs.map((tab) => (
          <Tab key={tab.key} title={tab.title} tabKey={tab.key}>
            <ItemsList data={tab.data} />
          </Tab>
        ))}
      </Tabs>
    </div>
  );
};

export default EffectsOnIndex;
