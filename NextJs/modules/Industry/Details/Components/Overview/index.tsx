import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import CoGroupSymbols from './CoGroupSymbols';
import CustomerPower from './CustomerPower';
import IndividualBuyMinusSell from './IndividualBuyMinusSell';
import InoutCashFlow from './InoutCashFlow';
import OwnershipChange from './OwnershipChange';
import SuspiciousValue from './SuspiciousValue';
import TradeCapita from './TradeCapita';

const Overview = ({ data: clientData }: { data: any }) => {
  const tabConfig = [
    {
      key: 'coGroupSymbols',
      component: CoGroupSymbols,
      data: clientData?.coGroupInstruments,
    },
    {
      key: 'realInFlowAndOutFlowNet',
      component: InoutCashFlow,
      data: clientData?.maximumCashFlow,
    },
    {
      key: 'suspiciousVolume',
      component: SuspiciousValue,
      data: clientData?.suspiciousValue,
    },
    {
      key: 'ownershipChange',
      component: OwnershipChange,
      data: clientData?.ownershipChange,
    },
    { key: 'perCapita', component: TradeCapita, data: clientData?.tradeCapita },
    {
      key: 'realBuyPower',
      component: CustomerPower,
      data: clientData?.customerPower,
    },
    {
      key: 'netRealBuy',
      component: IndividualBuyMinusSell,
      data: clientData?.individualBuyMinusSell,
    },
  ];

  const { t } = useTranslation();
  const { onTabChange, activeTab } = useTabsChangeQS(
    'cogroup',
    'coGroupSymbols'
  );

  return (
    <Card >
      <Tabs
        onChange={onTabChange}
        activeTab={activeTab}
        className="custom-tabs"
        id="cogroup-charts"
      >
        {tabConfig.map(({ key, component: Component, data }) => (
          <Tab key={key} title={t(key)} tabKey={key}>
            <Component data={data} />
          </Tab>
        ))}
      </Tabs>
    </Card>
  );
};

export default Overview;
