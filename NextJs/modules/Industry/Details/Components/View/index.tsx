import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';
import TechnicalState from '../Technical';
import TrendCharts from '../Trends';
import IndustryReturn from './IndustryReturn';
import OneGlance from './OneGlance';

const View = () => {
  const { onTabChange, activeTab } = useTabsChangeQS('view', 'inOneGlance');
  const { t } = useTranslation();
  const { trend } = useContext(IndustryDetailsContext) ?? {};
  return (
    <Card >
      <Tabs
        onChange={onTabChange}
        activeTab={activeTab}
        className="custom-tabs"
        id="main-charts"
      >
        <Tab title={t('inOneGlance')} key="inOneGlance" tabKey='inOneGlance'>
          <OneGlance onTabChange={onTabChange} />
        </Tab>
        <Tab title={t('returns')} key="returns" tabKey='returns'>
          <IndustryReturn />
        </Tab>
        {trend ? (
          <Tab title={t('trends')} key="trends" tabKey='trends'>
            <TrendCharts {...trend} />
          </Tab>
        ) : null}
        <Tab title={t('technical')} key="technical" tabKey='technical'>
          <TechnicalState />
        </Tab>
      </Tabs>
    </Card>
  );
};

export default View;
