import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import { useEffect } from 'react';

const ColumnMiniChart = () => {
  useEffect(() => {
    stockChart({
      chart: {
        renderTo: 'bubble-mini-chart',
        backgroundColor: 'var(--bg)',
        width: 204,
        spacingBottom: -20,
        spacingTop: 0,
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
        borderColor: 'var(--border)',
        borderWidth: 1,
        borderRadius: 16,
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
      },
      yAxis: {
        labels: {
          enabled: false,
        },
        gridLineColor: 'transparent',
        plotLines: [
          {
            value: 0,
            dashStyle: 'LongDash',
            color: 'var(--border)',
          },
        ],
      },
      tooltip: {
        enabled: false,
        shared: true,
      },
      plotOptions: {
        column: {
          borderRadius: 0,
        },
      },
      series: [
        {
          type: 'column',
          dataGrouping: {
            enabled: false,
          },
          color: 'var(--green)',
          negativeColor: 'var(--red)',
          data: [
            [1, 23],
            [2, -14],
            [3, 13],
            [4, 8],
            [5, 0],
            [6, 12],
            [7, 11],
            [8, 12],
            [9, 5],
            [10, -23],
            [11, 19],
            [12, -1],
            [13, 3],
            [14, -20],
            [15, -14],
            [16, -13],
            [17, 17],
            [18, 11],
            [19, -19],
            [20, 8],
            [21, 3],
            [22, 0],
            [23, 22],
            [24, 20],
            [25, -22],
            [26, 10],
            [27, 22],
            [28, 22],
            [29, -23],
            [30, 19],
          ],
        },
      ],
    });
  }, []);
  return <ChartContainer id="bubble-mini-chart" loading={false} height={76} />;
};

export default ColumnMiniChart;
