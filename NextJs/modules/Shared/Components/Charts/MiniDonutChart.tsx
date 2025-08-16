import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const AssetMiniChart = ({
  id,
  data,
  width = 80,
  height,
  labelXPosition,
  labelYPosition,
  isRealData,
}: {
  id: string;
  data: number[];
  width?: number;
  height?: number;
  labelXPosition?: number;
  labelYPosition?: number;
  isRealData?: boolean;
}) => {
  const { t } = useTranslation();
  const colors = [
    'var(--purple)',
    'var(--turquise)',
    'var(--orange)',
    'var(--blue)',
    'var(--red)',
  ];
  useEffect(() => {
    stockChart({
      chart: {
        renderTo: id,
        backgroundColor: 'var(--bg)',
        width: width,
        spacingBottom: -20,
        spacingTop: -20,
        style: {
          fontFamily: 'inherit',
        },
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
      },
      yAxis: {
        labels: {
          enabled: false,
        },
      },
      tooltip: {
        enabled: false,
        shared: true,
      },
      plotOptions: {
        pie: {
          innerSize: width - 15,
          size: width,
          borderRadius: 10,
          dataLabels: {
            connectorPadding: 0,
            padding: 0,
            enabled: false,
            distance: '-100%',
            position: 'center',
            x: labelXPosition,
            y: labelYPosition,
            // x: isRealData ? 3 : -9,
            // y: isRealData ? 3 : 0,
            connectorColor: 'transparent',
            connectorWidth: 0,
            style: {
              fontSize: isRealData ? '.75rem' : '.6875rem',
            },
          },
          states: {
            hover: {
              halo: null,
            },
          },
          events: {
            mouseOut: function () {
              this.chart.hoverPoints?.forEach((p) => {
                p.update(
                  {
                    dataLabels: {
                      enabled: false,
                    },
                  },
                  false,
                  false
                );
              });
            },
          },
          point: {
            events: {
              mouseOver: function (e: any) {
                let y = this.y;
                this.update({
                  dataLabels: {
                    enabled: true,
                    formatter: function () {
                      return `<span style="color:${isRealData ? 'var(--text)' : 'var(--gray)'}"> <div style='display:flex;direction:rtl;gap:.3125rem'><span>${y?.toFixed(0)}%</span>${isRealData ? '' : `<span>${t('stocks')}</span>`}</div></span>`;
                    },
                    useHTML: true,
                  },
                });
              },
              mouseOut: function (e: any) {
                this.update({
                  dataLabels: {
                    enabled: false,
                  },
                });
              },
            },
          },
        },
      },
      series: [
        {
          type: 'pie',
          data: data.map((value, index) => ({
            y: value,
            color: colors[index],
          })),
        },
      ],
    });
  }, []);
  return <ChartContainer id={id} loading={false} height={height} />;
};

export default AssetMiniChart;
