import { navigateToMarketInfo } from 'config/routes';
import { ctxIndustry } from 'modules/MarketOverview/Context';
import sharedContext from 'modules/Shared/Context';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';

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
  const ctx = useContext(ctxIndustry);
  const { socket } = useContext(sharedContext);
  const manipulateReturnOf1DaysAgo: TDataColumnChartComponent[] | undefined = useMemo(() => {
    return ctx?.returnOf1DaysAgo.map(item => ({
      label: item.key,
      pageUrl: item.pageUrl,
      id: item.isin,
      y: item.value,
    })) ?? []
  }, [ctx?.returnOf1DaysAgo])
  const chartRef = useRef<Highcharts.Chart | null>(null);
  const [realData, setRealData] = useState<TDataColumnChartComponent[]>(manipulateReturnOf1DaysAgo);
  useEffect(() => {
    if (!socket) return;
    const handleStockLastPrice = (item: StockLastPriceLiveInfo) => {
      const indexChanged = realData.findIndex(
        (x) => x.id === item.instrumentIsin
      );

      if (indexChanged !== -1) {
        const manipulateItemChanged: TDataColumnChartComponent = {
          ...realData[indexChanged],
          y: item.lastPriceChangePercent as number,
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
          data: realData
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
          <Title className="only-desktop" as="h4" children="returns" />
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'industry',
            category: 'returns',
            sort: 'desc',
            col: 'changePercentageRelativeToPreviousDay',
          })}
          target={'_self'}
        />
      }
    >
      <ColumnChartPositiveAndNegativeValue
        id={chartId}
        onChartReady={(ref) => {
          chartRef.current = ref;
        }}
        // height={249}
        isPercentageValue
        loading={false}
        data={manipulateReturnOf1DaysAgo}
      />
    </Card>
  );
};

export default Returns;
