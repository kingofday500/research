import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import { useEffect } from 'react';
import { TabButtons } from 'react-kod';

const ReturnsMiniChart = () => {
  const chartData = [
    {
      date: 0,
      value: 90,
    },
    {
      date: 1,
      value: 140,
    },
    {
      date: 2,
      value: 100,
    },
    {
      date: 3,
      value: 150,
    },
    {
      date: 4,
      value: 130,
    },
    {
      date: 5,
      value: 110,
    },
    {
      date: 6,
      value: 150,
    },
    {
      date: 7,
      value: 120,
    },
    {
      date: 8,
      value: 150,
    },
    {
      date: 9,
      value: 120,
    },
    {
      date: 10,
      value: 100,
    },
  ];
  let crosshair: Highcharts.SVGElement;
  useEffect(() => {
    stockChart({
      chart: {
        renderTo: 'returns-mini-chart',
        backgroundColor: 'var(--bg)',
        width: 310,
        spacingTop: 0,
        spacingBottom: 0,
        spacingLeft: 10,
        spacingRight: 10,
        marginLeft: 0,
        marginRight: 0,
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
      },
      plotOptions: {
        series: {
          point: {
            events: {
              mouseOver: function () {
                var chart = this.series.chart,
                  r = chart.renderer,
                  left = chart.plotLeft,
                  top = chart.plotTop,
                  height = chart.plotHeight,
                  x = this.plotX ?? 0,
                  y = this.plotY ?? 0;

                crosshair = r
                  .path([
                    ['M', left + x, y + 10],
                    ['L', left + x, top + height],
                  ])
                  .attr({
                    'stroke-width': 1,
                    stroke: 'var(--blue)',
                  })
                  .add();
              },
              mouseOut: function () {
                crosshair.destroy();
              },
            },
          },
        },
        areaspline: {
          marker: {
            radius: 4,
            fillColor: 'var(--blue)',
            lineColor: 'var(--bg)',
          },
          lineWidth: 2,
          states: {
            hover: {
              lineWidth: 1,
            },
          },
          threshold: null,
        },
      },
      tooltip: {
        enabled: false,
        shared: true,
      },
      title: {
        text: '',
      },
      time: {
        useUTC: false,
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
      xAxis: {
        type: 'datetime',
        crosshair: false,
        lineWidth: 1,
        tickWidth: 0,
        lineColor: 'transparent',
        tickColor: 'transparent',
        labels: {
          enabled: false,
        },
      },
      yAxis: [
        {
          gridLineWidth: 0,
          gridLineColor: '#transparent',
          lineWidth: 0,
          labels: {
            enabled: false,
          },
        },
      ],
      series: [
        {
          type: 'areaspline',
          name: '',
          zoneAxis: 'x',
          data: chartData.map((x: any) => [x.date, x.value]),
          fillColor: {
            linearGradient: {
              x1: 0,
              y1: 0,
              x2: 0,
              y2: 1,
            },
            stops: [
              [0, 'rgba(147, 170, 253, 0.5)'],
              [1, 'rgba(198, 210, 253, 0.1)'],
            ],
          },
          lineColor: 'var(--blue)',
        },
      ],
    });
  }, []);
  return (
    <>
      <ChartContainer id="returns-mini-chart" loading={false} height={100} />
      <TabButtons
        tabs={[
          {
            key: 'tir',
            text: 'تیر',
          },
          {
            key: 'khordad',
            text: 'خرداد',
          },
          {
            key: 'ordibehesht',
            text: 'اردیبهشت',
          },
          {
            key: 'farvardin',
            text: 'فروردین',
          },
        ]}
      />
    </>
  );
};

export default ReturnsMiniChart;
