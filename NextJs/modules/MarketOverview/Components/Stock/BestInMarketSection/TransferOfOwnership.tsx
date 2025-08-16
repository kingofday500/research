import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { ctxStocks } from 'modules/MarketOverview/Context';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import { TManipulateStockHolder } from 'modules/Shared/Models/Chart';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from 'react-kod';
const TransferOfOwnership = ({ chartId }: { chartId: string }) => {
  const { t } = useTranslation();
  const ctx = useContext(ctxStocks);
  const manipulateStockHolders: TManipulateStockHolder[] | undefined = useMemo(() => {
    return ctx?.stockHolders.map(item => ({
      label: item.symbol,
      pageUrl: item.pageUrl,
      id: item.instrumentIsin,
      y: item.value,
      tradeCapital: item.tradeCapital,
      tradeQuantity: item.tradeQuantity,
    })) ?? []
  }, [ctx?.stockHolders])
  const customTooltip = (data: any, y: any) => {
    return ` <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(y ?? 0, {
      prefix: '',
    })}%
    </span>
    <span>${t('transferOfOwnership')}</span>
    </div>
    <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(data.tradeQuantity ?? 0, {
      prefix: '',
    })}
    </span>
    <span>${t('volume')}</span>
    </div>
    <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
    <span>
    ${formatNumber(data.tradeCapital ?? 0, {
      prefix: '',
    })}
    </span>
    <span>${t('value')}</span>
    </div>
    `;
  };

  return (
    <Card
      title={
        <>
          <div className="only-mobile"></div>
          <div className={styles.tooltipWrapperDesktop}>
            <Title as="h4" children="transferOfOwnership" />
            <InfoTooltip title={infoDescription.transferOfOwnership} />
          </div>
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'stocks',
            category: 'tradesAndMarket',
            sort: 'desc',
            col: 'ownershipChangePercentage',
          })}
          target={'_self'}
        />
      }
    >
      <ColumnChartAbsoluteValue
        id={chartId}
        loading={false}
        color="var(--blue)"
        height={245}
        customTooltip={customTooltip}
        isPercentageValue
        data={
          detectingIsMobile() ? (manipulateStockHolders?.slice(0, 5) ?? []) : manipulateStockHolders
        }
      />
    </Card>
  );
};

export default TransferOfOwnership;
