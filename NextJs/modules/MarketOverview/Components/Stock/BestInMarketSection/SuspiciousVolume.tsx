import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { ctxStocks } from 'modules/MarketOverview/Context';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from 'react-kod';

const SuspiciousVolume = ({ chartId }: { chartId: string }) => {
  const ctx = useContext(ctxStocks);
  const { t } = useTranslation();
  const manipulateTopTradesSuspicious = ctx?.topTradesSuspicious.map(item => ({
    label: item.symbol,
    pageUrl: item.pageUrl,
    id: item.instrumentIsin,
    y: item.value,
    tradeQuantity: item.tradeQuantity,
    volumeAvg30Days: item.volumeAvg30Days
  })) ?? []

  const customTooltip = (data: any, y: any) => {
    return ` <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">  
     ${formatNumber(data.tradeQuantity, {
      prefix: '',
    })}
    <span>${t('volumeDay')}</span>   
    </div>
    `;
    // ${
    //   data.volumeAvg30Days || data.volumeAvg30Days == 0
    //     ? ` <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    // ${formatNumber(data.volumeAvg30Days ?? 0, {
    //   prefix: '',
    // })}
    // <span>${t('monthlyVolumeAverage')}</span>
    // </div>`
    //     : ''
    // }
  };
  return (
    <Card
      title={
        <>
          <div className="only-mobile"></div>

          <div className={styles.tooltipWrapperDesktop}>
            <Title as="h4" children="suspiciousVolume" />
            {/* <InfoTooltip title={infoDescription.suspiciousVolume} /> */}
          </div>
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'stocks',
            category: 'tradesAndMarket',
            sort: 'desc',
            col: 'suspiciousValue',
          })}
          target={'_self'}
        />
      }
    >
      <ColumnChartAbsoluteValue
        customTooltip={customTooltip}
        id={chartId}
        loading={false}
        color="var(--blue)"
        height={245}
        visibleDataLabels
        yAxisLabelVisible={false}
        data={
          detectingIsMobile()
            ? manipulateTopTradesSuspicious.slice(0, 5)
            : manipulateTopTradesSuspicious
        }
      />
    </Card>
  );
};

export default SuspiciousVolume;
