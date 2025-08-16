import { convertTimeToDate } from 'helpers/utils/date';
import Context from 'modules/Fund/Landing/Context';
import InOutCashFlow from 'modules/Shared/Components/InOutCashFlow';
import styles from 'public/styles/app/fund/landing/funds-overview.module.scss';
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs } from 'react-kod';
import OverFlowCard from './OverFlowCard';

const NetRealBuy = () => {
  const { t } = useTranslation();
  const ctx = useContext(Context);
  const [activeTab, setActiveTab] = useState<string>('fixedIncome');
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };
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
        //     ? {
        label: 'commodity',
        data: handleConvertData(ctx?.aggregationTrade?.kalayi),
        // }
        // : null),
      },
    ],
    []
  );
  return (
    <OverFlowCard title={t('netProcessOfNetRealBuyAndSell')}>
      <Tabs onChange={handleActiveTab} activeTab={activeTab} variant="pill">
        {tabItem.map((item) => (
          <Tab
            key={item.label as string}
            title={t(item.label as string)}
            tabKey={item.label}
          >
            <div className={styles.chart_wrapper}>
              <InOutCashFlow
                spacings={{ spacingTop: 30, spacingLeft: -5, spacingRight: 10 }}
                className={styles.cashflow_chart}
                id={item.label as string}
                data={item.data as any}
                height={280}
              />
            </div>
          </Tab>
        ))}
      </Tabs>
    </OverFlowCard>
  );
};

export default NetRealBuy;
