import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import highstock, { SeriesOptionsType, dateFormat } from 'highcharts/highstock';
import sharedContext from 'modules/Shared/Context';
import { useContext, useEffect, useRef } from 'react';
import ChartContainer, { ChartContainerProps } from '../ChartContainer';

type SimpleHighChartProps = {
  onChartReady?: (chart: highstock.StockChart) => void;
  tooltipFormatter?: (
    tolltipCtx: highstock.TooltipFormatterContextObject,
    data: []
  ) => string;
  series: (SeriesOptionsType & { data: unknown[] })[] | undefined;
  height: number;
  id: string;
  visibleYAxis?: boolean;
  visibleXAxis?: boolean;
} & ChartContainerProps;
const SimpleHighChart = ({
  series,
  id,
  height,
  visibleXAxis,
  visibleYAxis,
  onChartReady,
  ...rest
}: SimpleHighChartProps) => {
  const { theme } = useContext(sharedContext);
  const chart = useRef<highstock.StockChart>();
  useEffect(() => {
    if (!series?.length) return;
    // highstock.AST.bypassHTMLFiltering = true;
    chart.current = highstock.stockChart(id, {
      accessibility: {
        enabled: true,
      },
      chart: {
        style: {
          fontFamily: 'inherit',
        },
        // type: ,
        type: '',
        spacingBottom: 0,
        spacingTop: 0,
        spacingLeft: 0,
        className: 'index-chart',
        backgroundColor: 'var(--bg)',
        // height: height,
      },

      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          return createTooltip(
            [
              {
                value: formatNumber(this.y, { prefix: '' }),
                color: this.color as string,
                dir: 'ltr',
              },
            ],
            theme,
            dateFormat('%Y/%m/%d', this.x as number)
          );
        },
      },

      credits: {
        enabled: false,
      },
      navigator: {
        enabled: false,
      },
      rangeSelector: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      legend: {
        enabled: false,
      },
      time: {
        useUTC: false,
      },
      xAxis: {
        crosshair: false,
        visible: visibleXAxis ?? true,
        lineWidth: 1,
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',

        labels: {
          autoRotationLimit: 60,
          style: {
            fontSize: '13px',
          },
        },
      },
      yAxis: [
        {
          gridLineWidth: 0,
          lineWidth: 0,
          showLastLabel: true,
          endOnTick: true,
          visible: visibleYAxis ?? true,
          labels: {
            align: 'left',
            style: {
              fontSize: '13px',
            },
            formatter() {
              return this.value
                ? thousondSeparator(parseFloat(this.value.toString()))
                : '-';
            },
          },
          lineColor: '#F3F5F9',
          opposite: true,
        },
      ],
      series: series,
    });
    onChartReady?.(chart.current);
  }, []);
  return (
    <ChartContainer
      id={id}
      height={height}
      noData={series?.every((item) => item?.data.length === 0)}
      {...rest}
    />
  );
};

export default SimpleHighChart;
