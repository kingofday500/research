import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { IOverViewStocksAdditional } from 'modules/MarketOverview/models';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import NavigationLoading from 'modules/Shared/Components/PageWrapper/NavigationLoading';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';

const RealTransactions = ({
  transactionData,
  isTransactionDataLoading,
}: {
  transactionData: IOverViewStocksAdditional;
  isTransactionDataLoading: boolean;
}) => {
  const [activeTab, setActiveTab] = useState<string>('perCapita');
  const { t } = useTranslation();

  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };

  const manipulateIndividualPerCapitas = transactionData?.individualPerCapitas.map(item => ({
    label: item.symbol,
    pageUrl: item.pageUrl,
    id: item.instrumentIsin,
    y: item.value,
  })) ?? []
  const manipulateCustomerPowers = transactionData?.customerPowers.map(item => ({
    label: item.symbol,
    pageUrl: item.pageUrl,
    id: item.instrumentIsin,
    y: item.value,
  })) ?? []

  const manipulateIndividualBuyMinusSellCapitals = transactionData?.individualBuyMinusSellCapitals.map(item => ({
    label: item.symbol,
    pageUrl: item.pageUrl,
    id: item.instrumentIsin,
    y: item.value,
  })) ?? []
  const tabItem = useMemo(
    () => [
      {
        key: 'perCapita',
        data: detectingIsMobile()
          ? [...(manipulateIndividualPerCapitas.slice(15, 20) ?? [])]
          : manipulateIndividualPerCapitas,
        information: infoDescription.perCapita,
        color: null,
        href: navigateToMarketInfo({
          object: 'stocks',
          category: 'realTransactions',
          sort: 'desc',
          col: 'individualBuyPerCapita',
        }),
      },
      {
        key: 'buyPower',
        data: detectingIsMobile()
          ? manipulateCustomerPowers.slice(0, 5)
          : manipulateCustomerPowers,
        information: infoDescription.realBuyPower,
        color: 'var(--blue)',
        href: navigateToMarketInfo({
          object: 'stocks',
          category: 'realTransactions',
          sort: 'desc',
          col: 'customerPowerByFormula',
        }),
      },
      {
        key: 'netRealBuy',
        data: detectingIsMobile()
          ? manipulateIndividualBuyMinusSellCapitals.slice(0, 5)
          : manipulateIndividualBuyMinusSellCapitals,
        information: infoDescription.netRealBuy,
        color: 'var(--green)',
        href: navigateToMarketInfo({
          object: 'stocks',
          category: 'realTransactions',
          sort: 'desc',
          col: 'individualBuyMinusSellPerCapital',
        }),
      },
    ],
    [transactionData]
  );
  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
    <span>
    ${data.label}
    </span>
    <span>
    ${(activeTab === 'realBuyPower' ? thousondSeparator : formatNumber)(
      value ?? 0,
      {
        prefix: '',
      }
    )}
    </span>
    `;
  };

  return (
    <div id="real-transaction" >
      <Title
        size="extra-large"
        mobileSize="medium"
        style={{ marginBottom: ' 0.625rem' }}
      >
        {'realTransactions'}
      </Title>
      <Tabs onChange={handleActiveTab} activeTab={activeTab} variant="pill">
        {tabItem.map((item) => (
          <Tab
            key={item.key}
            tabKey={item.key}
            title={
              <div className={styles.tooltipWrapper}>
                {t(item.key)}
                <InfoTooltip title={item.information} />
              </div>
            }
          >
            <Card
              title={<div></div>}
              extra={<More href={item.href} target={'_self'} />}
            >
              {isTransactionDataLoading ? (
                <div className={styles.transactionLoading}>
                  <NavigationLoading />
                </div>
              ) : activeTab === 'buyPower' || activeTab === 'netRealBuy' ? (
                <ColumnChartAbsoluteValue
                  id={`real-transaction-stock-${item.key}`}
                  loading={isTransactionDataLoading}
                  height={252}
                  color={item.color}
                  data={item.data}
                  customTooltip={customTooltip}
                />
              ) : (
                <ColumnChartPositiveAndNegativeValue
                  id={`real-transaction-stock-${item.key}`}
                  loading={isTransactionDataLoading}
                  height={252}
                  color={item.color}
                  data={item.data}
                />
              )}
            </Card>
          </Tab>
        ))}
      </Tabs>
    </div>
  );
};

export default RealTransactions;
