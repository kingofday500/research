import { formatNumber } from 'helpers/utils/string';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import sharedContext from 'modules/Shared/Context';
import { TColumnChartProps, TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import {
  StockClosePriceLiveInfo,
  StockLastPriceLiveInfo,
  WebSocketEvents,
} from 'modules/Shared/Models/WebSocket';
import { useContext, useEffect, useRef, useState } from 'react';

type Props = {
  data: TDataColumnChartComponent[];
  event: 'closePrice' | 'lastPrice';
  hasSign: boolean;
  isPercentageValue?: boolean;
  customizeTooltip?: (
    e: TDataColumnChartComponent,
    y?: number | null | undefined,
    isFund?: boolean
  ) => string;
  hasAbsoluteColumnChart?: boolean;
  [key: string]: any;
} & TColumnChartProps;

const RealDataTabItemByColumnChart = ({
  event,
  data,
  hasSign,
  isPercentageValue,
  hasAbsoluteColumnChart,
  customizeTooltip,
  ...rest
}: Props) => {
  const { socket } = useContext(sharedContext);
  const [realData, setRealData] = useState<TDataColumnChartComponent[]>(data);
  const chartRef = useRef<Highcharts.Chart | null>(null);
  const customTooltip = (data: TDataColumnChartComponent, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
    <span>
    ${data.label}
    </span>
    <span>
    ${formatNumber(value ?? 0, {
      prefix: isPercentageValue ? '%' : '',
    })}
    </span>
    <span>
    ${data?.subLabel ? `<div style="color:var(--purple)">${data?.subLabel ?? ''}</div>` : ''}
    </span>
    `;
  };
  const hasLatPrice = event === 'lastPrice';
  const webSocketType =
    event === 'lastPrice'
      ? WebSocketEvents.stockLastPrice
      : WebSocketEvents.stockClosePrice;
  useEffect(() => {
    if (!socket) return;
    const handleChangeValue = (
      item: StockLastPriceLiveInfo & StockClosePriceLiveInfo
    ) => {
      const indexChanged = realData.findIndex(
        (x) => x.id === item.instrumentIsin
      );
      if (indexChanged !== -1) {
        const manipulateItemChanged:TDataColumnChartComponent = {
          ...realData[indexChanged],
          y: hasLatPrice
            ? (item.lastPriceChangePercent as number)
            : (item.totalTradeValue as number),
        };

        realData[indexChanged] = manipulateItemChanged;

        setRealData([...realData]);
      }
    };
    socket
      .off(webSocketType, handleChangeValue)
      .on(webSocketType, handleChangeValue);
    return () => {
      socket.off(webSocketType, handleChangeValue);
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
      yAxis: hasAbsoluteColumnChart
        ? {}
        : {
          min: -Math.max(...realData.map((item) => Math.abs(item.y))),
          max: Math.max(...realData.map((item) => Math.abs(item.y))),
        },
    });
  }, [realData]);
  return hasAbsoluteColumnChart ? (
    <ColumnChartAbsoluteValue
      data={data}
      onChartReady={(ref) => {
        chartRef.current = ref;
      }}
      {...rest}
      customTooltip={
        customizeTooltip
          ? customizeTooltip
          : hasSign
            ? undefined
            : customTooltip
      }
    />
  ): (
    <ColumnChartPositiveAndNegativeValue
      data={data}
      onChartReady={(ref) => {
        chartRef.current = ref;
      }}
      {...rest}
      isPercentageValue={isPercentageValue}
      customTooltip={
        customizeTooltip
          ? customizeTooltip
          : hasSign
            ? undefined
            : customTooltip
      }
    />
  );
};

export default RealDataTabItemByColumnChart;
