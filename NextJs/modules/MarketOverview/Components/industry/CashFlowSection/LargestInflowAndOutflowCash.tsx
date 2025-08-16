import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { mergeClass } from 'helpers/utils/string';
import { ctxIndustry } from 'modules/MarketOverview/Context';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext } from 'react';
import { Card } from 'react-kod';

const LargestInflowAndOutflowCash = ({ chartId }: { chartId: string }) => {
  const ctx = useContext(ctxIndustry);
  const manipulateIndustryCashFlow = ctx?.industryCashFlow.map(item => ({
    label: item.key,
    pageUrl: item.pageUrl,
    id: item.key,
    y: item.value,
  })) ?? []
  return (
    <Card
      title={
        <>
          <div className="only-mobile"></div>
          <div className={mergeClass('only-desktop', styles.tooltipWrapper)}>
            <Title as="h4" children="largestInflowAndOutflowCash" />
            <InfoTooltip title={infoDescription.largestInflowAndOutflowCash} />
          </div>
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'industry',
            category: 'realTransactions',
            col: 'cashFlow',
            sort: 'desc',
          })}
          target={'_self'}
        />
      }
    >
      <ColumnChartPositiveAndNegativeValue
        id={chartId}
        loading={false}
        height={425}
        data={
          detectingIsMobile()
            ? (manipulateIndustryCashFlow.slice(0, 5) ?? [])
            : (manipulateIndustryCashFlow ?? [])
        }
      />
    </Card>
  );
};

export default LargestInflowAndOutflowCash;
