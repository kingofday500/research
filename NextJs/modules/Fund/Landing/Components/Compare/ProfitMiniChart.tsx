import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import { useEffect } from 'react';

const ProfitMiniChart = () => {
  useEffect(() => {
    stockChart({
      chart: {
        renderTo: 'profit-mini-chart',
        backgroundColor: 'var(--bg)',
        width: 100,
        spacingBottom: 0,
        spacingTop: -30,
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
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
      title: {
        text: '',
      },
      credits: {
        enabled: false,
      },
      legend: {
        enabled: false,
      },
      xAxis: {
        labels: {
          enabled: false,
        },
        tickColor: 'transparent',
        lineColor: 'transparent',
        crosshair: {
          width: 35,
          color: 'var(--hover)',
        },
      },
      yAxis: {
        labels: {
          enabled: false,
        },
        gridLineColor: 'transparent',
        max: 12,
      },
      tooltip: {
        enabled: false,
        shared: true,
      },
      plotOptions: {
        column: {
          borderRadius: 3,
          states: {
            inactive: {
              opacity: 1,
            },
          },
        },
      },
      series: [
        {
          type: 'column',
          dataGrouping: {
            enabled: false,
          },
          color: 'var(--turquise)',
          data: [
            [0, 10],
            [1, 11],
          ],
        },
        {
          type: 'column',
          dataGrouping: {
            enabled: false,
          },
          color: 'var(--purple)',
          data: [
            [0, 8],
            [1, 9],
          ],
        },
      ],
    });
  }, []);
  return <ChartContainer id="profit-mini-chart" loading={false} height={95} />;
};

export default ProfitMiniChart;
