import { stockChart, XrangePointOptionsObject } from 'highcharts/highstock';
import { KeyValue } from 'modules/Fund/Shared/Models';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const IndustriesShareChart = ({ data }: { data: KeyValue[] | undefined }) => {
  const { t } = useTranslation();
  const chartColors = [
    '#9575cd',
    '#26c6da',
    '#ff9800',
    '#448aff ',
    '#f7525f',
    '#00a97f',
  ];
  const noDataCondition = !data || !data.length;
  useEffect(() => {
    if (!data?.length) return;
    let chartSeries: XrangePointOptionsObject[] = [];
    data.forEach((x: KeyValue, i: number) => {
      chartSeries.push({
        name: x.key,
        y: x.value,
        color:
          x.value && x.value > 100
            ? {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, x.key === 'سایر' ? '#e0e3eb ' : chartColors[i]],
                ],
              }
            : x.key === 'سایر'
              ? '#e0e3eb '
              : chartColors[i],
      });
    });
    stockChart({
      chart: {
        type: 'column',
        spacingTop: 4,
        renderTo: 'industries-chart',
        backgroundColor: 'var(--bg)',
        marginRight: 20,
        marginLeft: 20,
        height: 266,
        style: {
          fontFamily: 'inherit',
        },
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
      },
      title: {
        text: '',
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
        crosshair: {
          width: 100,
          color: 'var(--hover)',
        },
        lineColor: 'var(--hover)',
        tickColor: 'var(--bg)',
        labels: {
          useHTML: true,
          formatter: function () {
            return `<span style="color: ${chartSeries[Number(this.value)].name === 'سایر' ? '#787b86' : chartColors[Number(this.value)]}">${chartSeries[Number(this.pos)].name}</span>`;
          },
          style: {
            textAlign: 'center',
            width: 80,
            fontSize: '13px',
          },
        },
      },
      yAxis: {
        labels: {
          enabled: false,
        },
        gridLineColor: 'var(--hover)',
        gridLineDashStyle: 'Dash',
      },
      plotOptions: {
        column: {
          colors: chartColors,
          pointPadding: 0.4,
          borderWidth: 0,
          // pointWidth: 20,
          colorByPoint: true,
          dataLabels: {
            enabled: true,
            formatter: function () {
              return this.y!.toFixed(2) + '%';
            },
          },
        },
      },
      tooltip: {
        enabled: false,
        shared: true,
        useHTML: true,
      },
      exporting: {
        enabled: false,
      },
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: 420,
            },
            chartOptions: {
              chart: {
                height: 400,
              },
              xAxis: {
                crosshair: {
                  width: 50,
                },
                labels: {
                  rotation: 270,
                  useHTML: false,
                  align: 'left',
                  style: {
                    whiteSpace: 'nowrap',
                  },
                },
              },
            },
          },
        ],
      },
      series: [
        {
          type: 'column',
          data: chartSeries,
        },
      ],
    });
  }, [data]);
  return (
    <div id="industries-share-chart">
      <h3 className="title">{t('topFiveindustrialShareInFundPortfolio')}</h3>
      <ChartContainer
        id="industries-chart"
        loading={false}
        height={noDataCondition ? '100%' : 'auto'}
        noData={noDataCondition}
      />
    </div>
  );
};
export default IndustriesShareChart;
