import { navigateToMarketOverview } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { useNumberOfBuySellQueue } from 'modules/Home2/Hooks/StockMarketView/useNumberOfBuySellQueue';
import { TSellBuyQueueItem } from 'modules/Home2/Models';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CombinedProgressesWithLabels from 'modules/Shared/Components/CombinedProgressesWithLabels';
import classes from 'public/styles/app/home2/stockMarketView/number-of-buy-sell-Queue.module.scss';
import { Spinner } from 'react-kod';

export const NumberOfBuySellQueue = ({
  loading,
  data,
  hovered,
  lastSell,
  lastBuy,
}: {
  loading: boolean;
  hovered: boolean;
  data?: TSellBuyQueueItem[];
  lastSell?: number;
  lastBuy?: number;
}) => {
  const { CHART_ID, height, progresses, push, t } = useNumberOfBuySellQueue({
    loading,
    lastBuy,
    lastSell,
    data,
  });
  return (
    <BoxFloating
      className={mergeClass(classes.numberOfSellBuyQueue, 'only-desktop', [
        hovered,
        classes.hovered,
      ])}
      zIndex={14}
      //isChangePosition={hovered}
      top={hovered ? "calc(50% + 46px)" : "calc(50% + 6px)"}
      left={hovered ? "calc(50% + 90px)" : "calc(50% + 60px)"}
      duration={14}
    >
      <div className={classes.wrapper}>
        <span
          className={classes.label}
          onClick={() => {
            push(
              navigateToMarketOverview({
                marketTab: 'stocks',
                scrollTo: 'cashflow-column-stock-overview',
              })
            );
          }}
          role="button"
        >
          {t('numberOfBuySellQueuese')}
        </span>
        {loading ? (
          <div className="center">
            <Spinner />
          </div>
        ) : (
          <>
            <ChartContainer
              loading={loading}
              id={CHART_ID}
              height={height}
              noData={!data?.length}
            />
            <CombinedProgressesWithLabels items={progresses ?? []} spaceBetweenLabels />
          </>
        )}
      </div>
    </BoxFloating>
  );
};
