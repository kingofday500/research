import { navigateToMarketInfo } from 'config/routes';
import { ctxStocks } from 'modules/MarketOverview/Context';
import sharedContext from 'modules/Shared/Context';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import {
  StockLastPriceLiveInfo,
  WebSocketEvents,
} from 'modules/Shared/Models/WebSocket';
import { Card } from 'react-kod';

const Returns = ({ chartId }: { chartId: string }) => {
  const { t } = useTranslation();
  const ctx = useContext(ctxStocks);
  const { socket } = useContext(sharedContext);
  const manipulateStockHolders: TDataColumnChartComponent[] | undefined = useMemo(() => {
    return ctx?.return.map(item => ({
      label: item.symbol,
      pageUrl: item.pageUrl,
      id: item.instrumentIsin,
      y: item.value
    })) ?? []
  }, [ctx?.return])
  const chartRef = useRef<Highcharts.Chart | null>(null);

  const [realData, setRealData] = useState<TDataColumnChartComponent[]>(manipulateStockHolders);

  useEffect(() => {
    if (!socket) return;
    const handleStockLastPrice = (item: StockLastPriceLiveInfo) => {
      const indexChanged = realData.findIndex(
        (x) => x.id === item.instrumentIsin
      );

      if (indexChanged !== -1) {
        const manipulateItemChanged: TDataColumnChartComponent = {
          ...realData[indexChanged],
          y: Number(item.lastPriceChangePercent),
        };

        realData[indexChanged] = manipulateItemChanged;

        setRealData([...realData]);
      }
    };
    socket
      .off(WebSocketEvents.stockLastPrice, handleStockLastPrice)
      .on(WebSocketEvents.stockLastPrice, handleStockLastPrice);
    return () => {
      socket.off(WebSocketEvents.stockLastPrice, handleStockLastPrice);
    };
  }, [socket]);
  useEffect(() => {
    if (!chartRef.current) {
      return;
    }
    chartRef.current?.update({
      series: [
        {
          type: 'column',
          data: realData,
        },
      ],
      xAxis: {
        categories: realData
          .sort((a, b) => b.y - a.y)
          .map((item) => item.label),
      },
      yAxis: {
        min: -Math.max(...realData.map((item) => Math.abs(item.y))),
        max: Math.max(...realData.map((item) => Math.abs(item.y))),
      },
    });
  }, [realData]);

  return (
    <Card
      title={
        <>
          <div className="only-mobile"></div>
          <Title
            className="only-desktop"
            as="h4"
            children={`${t('returns')} ${t('day')}`}
          />
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'stocks',
            category: 'returns',
            sort: 'desc',
            col: 'lastPriceChangePercent',
          })}
          target={'_self'}
        />
      }
    >
      <ColumnChartPositiveAndNegativeValue
        onChartReady={(ref) => {
          chartRef.current = ref;
        }}
        id={chartId}
        loading={false}
        height={245}
        isPercentageValue
        data={manipulateStockHolders}
      />
    </Card>
  );
};

export default Returns;
