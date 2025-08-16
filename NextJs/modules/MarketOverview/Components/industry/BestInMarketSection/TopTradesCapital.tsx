import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { ctxIndustry } from 'modules/MarketOverview/Context';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import sharedContext from 'modules/Shared/Context';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import {
  StockClosePriceLiveInfo,
  WebSocketEvents,
} from 'modules/Shared/Models/WebSocket';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Card } from 'react-kod';

const TopTradesCapital = ({ chartId }: { chartId: string }) => {
  const chartRef = useRef<Highcharts.Chart | null>(null);
  const ctx = useContext(ctxIndustry);
  const { socket } = useContext(sharedContext);
  console.log(ctx?.topTotalTradeValue)
  const manipulateTopTotalTradeValue: TDataColumnChartComponent[] | undefined = useMemo(() => {
    return ctx?.topTotalTradeValue.map(item => ({
      label: item.key,
      pageUrl: item.pageUrl,
      id: item.isin,
      y: item.value,
    })) ?? []
  }, [ctx?.topTotalTradeValue])
  const [realData, setRealData] = useState<TDataColumnChartComponent[]>(manipulateTopTotalTradeValue);

  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
    <span>
    ${data.label}
    </span>
    <span>
    ${formatNumber(value ?? 0, {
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
        const manipulateItemChanged = {
          ...realData[indexChanged],
          y: item.tradesQuantity as number,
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
    const chartData = detectingIsMobile()
      ? realData.sort((a, b) => a.y - b.y).slice(0, 5)
      : realData;
    chartRef.current?.update({
      series: [
        {
          type: 'column',
          data: chartData,
        },
      ],
      xAxis: {
        categories: chartData
          .sort((a, b) => b.y - a.y)
          .map((item) => item.label),
      },
    });
  }, [realData]);
  return (
    <Card
      title={
        <>
          <div className="only-mobile"></div>

          <Title className="only-desktop" as="h4" children="trades" />
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'industry',
            category: 'effectsOnMarket',
            col: 'tradeCapital',
            sort: 'desc',
          })}
          target={'_self'}
        />
      }
    >
      <ColumnChartAbsoluteValue
        id={chartId}
        color="var(--blue)"
        // height={199}
        onChartReady={(ref) => {
          chartRef.current = ref;
        }}
        loading={false}
        data={manipulateTopTotalTradeValue}
        customTooltip={customTooltip}
      />
    </Card>
  );
};

export default TopTradesCapital;
