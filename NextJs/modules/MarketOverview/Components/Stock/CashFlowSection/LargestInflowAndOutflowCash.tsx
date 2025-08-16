import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import { ctxStocks } from 'modules/MarketOverview/Context';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext } from 'react';
import { Card } from 'react-kod';
import ColumnChartCombinedDataBySwitch from '../../Shared/ColumnChartCombinedDataBySwitch';

const LargestInflowAndOutflowCash = ({ chartId }: { chartId: string }) => {
  const ctx = useContext(ctxStocks);
  return (
    <Card
      id="cashflow-column-stock-overview"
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
            object: 'stocks',
            category: 'realTransactions',
            sort: 'desc',
            col: 'maximumCashFlow',
          })}
        />
      }
    >
      <ColumnChartCombinedDataBySwitch
        baseData={ctx?.instrumentCashFlow.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value
        })) ?? []}
        combinableData={ctx?.fundCashFlow.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.nationalCode,
          subLabel:item.fundType,
          y: item.value
        })) ??[]}
        id={chartId}
        height={205}
        mobileHeight={335}
        labelSwitch={'comparisonWithFund'}
        extraButton={
          <More
            href={navigateToMarketInfo({
              object: 'stocks',
              category: 'realTransactions',
              sort: 'desc',
              col: 'maximumCashFlow',
            })}
            target={'_self'}
          />
        }
      />
    </Card>
  );
};

export default LargestInflowAndOutflowCash;
