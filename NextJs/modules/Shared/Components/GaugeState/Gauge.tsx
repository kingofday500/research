import Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { IndicatorAction } from '../../../Stock/Details/Models';
interface GaugeProps {
  id: string;
  loading?: boolean;
  name?: string;
  value?: number;
  height?: number;
  width?: number;
  action?: IndicatorAction;
  size?: string | number;
  margin?: number | number[];
  center?: (string | number)[];
}
const Gauge = ({
  id,
  action,
  height = 170,
  width = 310,
  loading = false,
  name,
  value,
  size = '90%',
  center = ['50%', '50%'],
  margin = [0, 0, 0, 0],
}: GaugeProps) => {
  const tickColors = useMemo(
    () => [
      '#F65260',
      '#E85075',
      '#E04F85',
      '#D64E94',
      '#CC4DA7',
      '#C14CB9',
      '#B44ACE',
      '#A749E4',
      '#9A47FA',
      '#8554F3',
      '#7064E4',
      '#5C72D8',
      '#4981CA',
      '#388DBF',
      '#2999B5',
      '#1EA3AE',
      '#1a919c',
      '#17838d',
      '#17838d',
      '#17838d',
      '#17838d',
      '#17838d',
    ],
    []
  );
  const { t } = useTranslation();
  useEffect(() => {
    HighchartsMore(Highcharts);
  }, []);
  useEffect(() => {
    if (typeof value === 'undefined') return;
    Highcharts.chart({
      chart: {
        type: 'gauge',
        renderTo: id,
        backgroundColor: 'var(--bg)',
        plotBackgroundColor: undefined,
        plotBackgroundImage: undefined,
        plotBorderWidth: 0,
        plotShadow: false,
        height: height,
        width: width,
        spacing: [0, 0, 0, 0],
        margin,
        events: {
          load: function () {
            let ticks = Object.keys(this.yAxis[0].minorTicks);
            ticks.forEach((k, idx) => {
              let colorIdx = Math.floor((22 * (idx + 1)) / ticks.length) - 1;
              this.yAxis[0].minorTicks[k].mark?.css({
                stroke: tickColors[colorIdx < -1 ? 0 : colorIdx],
              });
              if (parseInt(k) > value)
                this.yAxis[0].minorTicks[k].mark?.addClass('gray');
            });
          },
        },
      },
      title: {
        text: undefined,
      },
      credits: {
        enabled: false,
      },
      pane: {
        startAngle: -90,
        endAngle: 90,
        center: center,
        size: size,
        background: undefined,
      },
      plotOptions: {
        solidgauge: {
          radius: '80%',
        },
      },
      yAxis: {
        min: 0,
        max: 100,
        tickInterval: 5.5,
        lineWidth: 0,
        tickWidth: 0,
        tickLength: 20,
        minorTickWidth: 5,
        minorTicks: true,
        minorTickInterval: 5,
        minorTickLength: 20,
        tickPosition: 'inside',
        minorTickColor: '#666',
        tickColor: '#666',
        labels: {
          enabled: false,
        },
      },
      tooltip: {
        enabled: false,
      },
      series: [
        {
          name: name,
          type: 'gauge',
          data: [value],
          color: 'red',
          dial: {
            radius: '105%',
            backgroundColor: 'var(--text)',
            baseWidth: 5,
            topWidth: 5,
            baseLength: '90%',
            rearLength: '-75%',
          },
          pivot: {
            radius: undefined,
          },
          dataLabels: {
            enabled: true,
            formatter: function () {
              switch (action) {
                case IndicatorAction.StrongBuy:
                  return `
                                <div class="text-center">
                                    <div class="gauge-label" style="color:var(--greenActive)">${t('strongBuy')}</div>
                                </div>
                                `;
                case IndicatorAction.Buy:
                  return `
                                <div class="text-center">
                                    <div class="gauge-label" style="color:var(--green)">${t('buy')}</div>
                                </div>
                                `;
                case IndicatorAction.Sell:
                  return `
                                <div class="text-center">
                                    <div class="gauge-label" style="color: var(--red)">${t('sell')}</div>
                                </div>
                                `;
                case IndicatorAction.StrongSell:
                  return `
                                    <div class="text-center">
                                        <div class="gauge-label" style="color: var(--red)">${t('strongSell')}</div>
                                    </div>
                                    `;
                default:
                  return `
                                <div class="text-center">                                                      
                                    <div class="gauge-label" style="color: var(--purple)">${t('neutral')}</div>
                                </div>
                                `;
              }
            },
            borderWidth: 0,
            useHTML: true,
            position: 'center',
            verticalAlign: 'bottom',
            style: {
              fontFamily: 'inherit',
            },
          },
        },
      ],
      responsive: {
        // rules: [{
        //     condition: {
        //         maxWidth: config.breakpoints.lg
        //     },
        //     chartOptions: {
        //         chart: {
        //             width: "100%"
        //         }
        //     }
        // }]
      },
    });
  }, [value]);
  return (
    <ChartContainer
      className="gauge"
      id={id}
      loading={loading}
      height={height}
      width="auto"
    />
  );
};
export default Gauge;
