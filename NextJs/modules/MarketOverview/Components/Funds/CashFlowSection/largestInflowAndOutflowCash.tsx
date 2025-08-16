import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import { ctxFunds } from 'modules/MarketOverview/Context';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext } from 'react';
import { Card } from 'react-kod';
import ColumnChartCombinedDataBySwitch from '../../Shared/ColumnChartCombinedDataBySwitch';

const LargestInflowAndOutflowCash = ({ chartId }: { chartId: string }) => {
  const ctx = useContext(ctxFunds);

  return (
    <Card
      title={
        <div className={styles.tooltipWrapperDesktop}>
          <Title as="h4" children="largestInflowAndOutflowCash" />
          <InfoTooltip title={infoDescription.largestInflowAndOutflowCash} />
        </div>
      }
      extra={
        <More
          className="only-desktop"
          href={navigateToMarketInfo({
            object: 'fund',
            category: 'realTransactions',
            sort: 'desc',
            col: 'maximumCashFlow',
          })}
          target={'_self'}
        />
      }
    >
      <ColumnChartCombinedDataBySwitch
        baseData={ctx?.fundCashFlow.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.nationalCode,
          y: item.value,
          subLabel: item.fundType
        })) ?? []}
        combinableData={ctx?.instrumentCashFlow.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? []}
        id={chartId}
        height={300}
        labelSwitch={'comparisonWithStocks'}
        extraButton={
          <More
            className="only-mobile"
            href={navigateToMarketInfo({
              object: 'fund',
              category: 'realTransactions',
              sort: 'desc',
              col: 'maximumCashFlow',
            })}
          />
        }
      />
    </Card>
  );
};

export default LargestInflowAndOutflowCash;
