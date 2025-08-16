import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { thousondSeparator } from 'helpers/utils/string';
import { dateFormat, stockChart, StockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import { useContext, useEffect, useRef } from 'react';

interface LineChartByBackGroundStatusProps {
  containerId: string;
  series: any[];
  loading: boolean;
  noData: boolean;
  height?: string | number;
  min?: number;
  max?: number;
  tooltipFormatter?: (points: any, theme: string) => string;
  extraChartOptions?: Highcharts.Options;
  onChartReady?: (chart: StockChart) => void;
}

const LineChartByBackGroundStatus = ({
  containerId,
  series,
  loading,
  noData,
  height = '100%',
  min,
  max,
  tooltipFormatter,
  extraChartOptions,
  onChartReady,
}: LineChartByBackGroundStatusProps) => {
  const { theme } = useContext(sharedContext);
  const chartRef = useRef<StockChart | null>(null);

  useEffect(() => {
    if (loading || !series.length || series.every((item) => !item.data.length))
      return;
    const defaultConfig: Highcharts.Options = {
      chart: {
        renderTo: containerId,
        backgroundColor: 'transparent',
        style: { fontFamily: 'inherit' },
        spacingBottom: 20,
        spacingLeft: 25,
        height,
      },
      rangeSelector: { enabled: false },
      plotOptions: {
        series: {
          marker: { fillColor: 'var(--border)' },
          lineWidth: 2,
        },
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        shared: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          console.log(
            'Hovered series:',
            this.series?.name || this?.points?.map((p) => p.series.name)
          );
          const points = this.points || [this];
          return tooltipFormatter ? tooltipFormatter(points, theme) : '';
        },
      },
      title: { text: '' },
      credits: { enabled: false },
      navigator: {
        enabled: true,
        maskFill: 'rgba(37, 150, 190,0.3)',
        xAxis: { labels: { enabled: true } },
      },
      scrollbar: { enabled: false },
      legend: { enabled: false },
      xAxis: {
        type: 'datetime',
        crosshair: chartCrosshair(theme),
        lineWidth: 1,
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        endOnTick: true,
        showLastLabel: true,
        min,
        max,
        labels: {
          formatter: function () {
            return dateFormat(
              '%y/%m/%d',
              parseFloat(this.value?.toString() ?? '0')
            );
          },
          step: 2,
          style: { color: 'var(--bg)', fontSize: '13px' },
        },
      },
      yAxis: [
        {
          gridLineWidth: 1,
          crosshair: chartCrosshair(theme),
          showLastLabel: true,
          lineWidth: 0,
          gridLineColor: '#e0e3eb80',
          labels: {
            align: 'left',
            y: 2,
            style: { color: 'var(--bg)', fontSize: '13px' },
            formatter() {
              return thousondSeparator(Number(this.value)).toString();
            },
          },
        },
      ],
      series,
      responsive: {
        rules: [
          {
            condition: { maxWidth: config.breakpoints.xl },
            chartOptions: {
              chart: { spacingBottom: 0 },
              navigator: { enabled: false },
            },
          },
        ],
      },
    };
    const chartInstance = stockChart({
      ...defaultConfig,
      ...extraChartOptions,
      tooltip: {
        ...defaultConfig.tooltip,
        ...extraChartOptions?.tooltip,
      },
    });
    chartRef.current = chartInstance;
    onChartReady?.(chartInstance);
  }, [series, loading]);

  useEffect(() => {
    if (
      chartRef.current &&
      (min !== chartRef.current.xAxis[0].min ||
        max !== chartRef.current.xAxis[0].max)
    ) {
      chartRef.current.xAxis[0].setExtremes(min, max);
    }
  }, [min, max]);

  return (
    <ChartContainer
      id={containerId}
      loading={loading}
      height={height}
      noData={noData}
    />
  );
};

export default LineChartByBackGroundStatus;
