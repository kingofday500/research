import infoDescription from 'config/api/realData/tooltipInfo.json';
import { convertTimeToDate } from 'helpers/utils/date';
import { ctxFunds } from 'modules/MarketOverview/Context';
import InOutCashFlow from 'modules/Shared/Components/InOutCashFlow';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import Title from 'modules/Shared/Components/Title';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';

const NetInOutCashFlow = ({ chartId }: { chartId: string[] }) => {
  const { t } = useTranslation();
  const ctx = useContext(ctxFunds);
  const { query } = useRouter();
  const [activeTab, setActiveTab] = useState<string>(
    (query.netInOutCashFlowActiveTab as string) ?? 'fixedIncome'
  );
  const handleConvertData = (data: string[] | undefined) => {
    const currentDate = new Date();
    return data?.map((x) => {
      const [time, priceStr] = x.split('|');
      return {
        value: parseInt(priceStr, 10),
        date: convertTimeToDate(time, currentDate),
      };
    });
  };
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };
  const tabItem = useMemo(
    () => [
      {
        label: 'fixedIncome',
        data: handleConvertData(ctx?.aggregationTrade?.daramadSabet),
      },
      {
        label: 'stockType',
        data: handleConvertData(ctx?.aggregationTrade?.sahami),
      },
      {
        // ...(isFeatureConfirmed(featuresEnum.overview_cashFlow_commodity)
        //   ? {
        label: 'commodity',
        data: handleConvertData(ctx?.aggregationTrade?.kalayi),
        //   }
        // : null),
      },
      // {
      //   label: "gold",
      //   data: ctx?.aggregationTrade?.gold,
      // },
    ],
    []
  );
  return (
    <Card
      id="net-in-out-cashflow-fund-overview"
      title={
        <div className={styles.tooltipWrapperDesktop}>
          <Title as="h4" children="netInOutCashFlow" />
          <InfoTooltip title={infoDescription.netInOutCashFlowFunds} />
        </div>
      }
    >
      <Tabs
        onChange={handleActiveTab}
        activeTab={activeTab}
        variant="pill"
        changeToInputSelectInMobile
      >
        {tabItem.map((item, index) => (
          <Tab
            key={item.label as string}
            tabKey={item.label as string}
            title={t(item.label as string)}
          >
            <InOutCashFlow
              spacings={{ spacingLeft: 2 }}
              id={chartId[index] as string}
              data={item.data as any}
            />
          </Tab>
        ))}
      </Tabs>
    </Card>
  );
};

export default NetInOutCashFlow;
