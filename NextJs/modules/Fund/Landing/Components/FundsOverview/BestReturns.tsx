import Context from 'modules/Fund/Landing/Context';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import styles from 'public/styles/app/fund/landing/funds-overview.module.scss';
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs } from 'react-kod';
import OverFlowCard from './OverFlowCard';

const BestReturns = () => {
  const { t } = useTranslation();
  const ctx = useContext(Context);
  const [activeTab, setActiveTab] = useState<string>('stockType');
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };
  const tabItem = useMemo(
    (): { label: string, data: TDataColumnChartComponent[] }[] => [
      {
        label: 'fixedIncome',
        data: ctx?.return?.daramadSabet.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        label: 'stockType',
        data: ctx?.return?.sahami.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        // ...(isFeatureConfirmed(featuresEnum.overview_cashFlow_commodity)?
        //  {
        label: 'commodity',
        data: ctx?.return?.kalayi.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
        // }
        // : null),
      },
    ],
    []
  );
  return (
    <OverFlowCard title={t('bestReturnsFunds')}>
      <Tabs onChange={handleActiveTab} activeTab={activeTab} variant="pill">
        {tabItem.map((item) => (
          <Tab
            key={item.label as string}
            title={t(item.label as string)}
            tabKey={item.label}
          >
            <div className={styles.chart_wrapper}>
              <ColumnChartAbsoluteValue
                id={item.label as string}
                isPercentageValue
                height={234}
                // rotation={0}
                data={item?.data}
              />
              {/* <InOutCashFlow
                                spacings={{ spacingTop: 30, spacingLeft: -5, spacingRight: 10 }}
                                className={styles.cashflow_chart}
                                id={item.label as string}
                                data={item.data as any}
                            /> */}
            </div>
          </Tab>
        ))}
      </Tabs>
    </OverFlowCard>
  );
};

export default BestReturns;
