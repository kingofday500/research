import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { ctxStocks } from 'modules/MarketOverview/Context';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import sharedContext from 'modules/Shared/Context';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import {
  StockClosePriceLiveInfo,
  WebSocketEvents,
} from 'modules/Shared/Models/WebSocket';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';

const TopTradesCapital = ({ chartId }: { chartId: string }) => {
  const ctx = useContext(ctxStocks);
  const { socket } = useContext(sharedContext);
  const manipulationTradesCapital: TDataColumnChartComponent[] | undefined = useMemo(() => {
    return ctx?.topTradesCapital.map(item => ({
      label: item.symbol,
      pageUrl: item.pageUrl,
      id: item.instrumentIsin,
      y: item.value,

    })) ?? []
  }, [ctx?.stockHolders])
  const [realData, setRealData] = useState<TDataColumnChartComponent[]>(manipulationTradesCapital);
  const chartRef = useRef<Highcharts.Chart | null>(null);

  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
    <span>
    ${data.label}
    </span>
    <span>
    ${formatNumber(value, {
      prefix: '',
    })}
    </span>
    `;
  };
  useEffect(() => {
    if (!socket) return;
    const handleStockLastPrice = (item: StockClosePriceLiveInfo) => {
      const indexChanged = realData.findIndex(
        (x) => x.id === item.instrumentIsin
      );
      if (indexChanged !== -1) {
        const manipulateItemChanged: TDataColumnChartComponent = {
          ...realData[indexChanged],
          y: Number(item.totalTradeValue),
        };

        realData[indexChanged] = manipulateItemChanged;

        setRealData([...realData]);
      }
    };
    socket
      .off(WebSocketEvents.stockClosePrice, handleStockLastPrice)
      .on(WebSocketEvents.stockClosePrice, handleStockLastPrice);
    return () => {
      socket.off(WebSocketEvents.stockClosePrice, handleStockLastPrice);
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
          data: detectingIsMobile()
            ? realData.slice(0, 5)
            : realData,
        },
      ],
      xAxis: {
        categories: detectingIsMobile()
          ? realData
            .sort((a, b) => b.y - a.y)
            .slice(0, 5)
            .map((item) => item.label)
          : realData
            .sort((a, b) => b.y - a.y)
            .map((item) => item.label),
      },
    });
  }, [realData]);

  return (
    <ColumnChartAbsoluteValue
      id={chartId}
      onChartReady={(ref) => {
        chartRef.current = ref;
      }}
      color="var(--blue)"
      height={195}
      loading={false}
      data={manipulationTradesCapital}
      customTooltip={customTooltip}
    />
  );
};

export default TopTradesCapital;
