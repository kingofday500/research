import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { IMarketOptionsOverviewAdditional } from 'modules/MarketOverview/models';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Card } from 'react-kod';


const SuspiciousVolume = ({
  data,
  loading,
}: {
  data: IMarketOptionsOverviewAdditional | null;
  loading: boolean;
}) => {
  const { t } = useTranslation();

  const manipulateSuspicious =
    data?.suspiciousValue?.map((item) => ({
      label: item.optionName,
      pageUrl: item.pageUrl,
      tradeQuantity: item.tradeQuantity,
      y: item.value,
    })) ?? [];
  const customTooltip = (data: any, y: any) => {
    return ` <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">  
     ${formatNumber(data.tradeQuantity, {
       prefix: '',
     })}
    <span>${t('volumeDay')}</span>   
    </div>
    <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
  ${formatNumber(y ?? 0, {
    prefix: '',
  })}
    <span>${t('7daysVolumeAverage')}</span>
    </div>
    `;
  };
  return (
    <Card
      title={
        <>
          <div className="only-mobile"></div>

          <div className={styles.tooltipWrapperDesktop}>
            <Title as="h4" children="suspiciousVolume" />
            <InfoTooltip title="" />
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
        id="option-suspicious-volume"
        loading={loading}
        color="var(--blue)"
        height={300}
        visibleDataLabels
        yAxisLabelVisible={false}
        data={
          detectingIsMobile()
            ? manipulateSuspicious.slice(0, 5)
            : manipulateSuspicious
        }
      />
    </Card>
  );
};

export default SuspiciousVolume;
