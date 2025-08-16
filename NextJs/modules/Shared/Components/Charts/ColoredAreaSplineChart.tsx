import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import highstock from 'highcharts/highstock';
import sharedContext from 'modules/Shared/Context';
import { StatusMarketEnum } from 'modules/Shared/Models';
import { useContext, useEffect, useMemo, useRef } from 'react';
import ChartContainer, { ChartContainerProps } from '../ChartContainer';
export type TDataItem = {
  date: number;
  value: number | null;
  [key: string]: any;
};
export interface IColoredAreaSplineChartProps extends ChartContainerProps {
  title?: string;
  startDateTime?: number;
  endDateTime?: number;
  data: TDataItem[] | undefined;
  onChartReady?: (chart: highstock.StockChart) => void;
  tooltipFormatter?: (
    tolltipCtx: highstock.TooltipFormatterContextObject,
    data: TDataItem[]
  ) => string;
  dateFormat?: string;
  hasLiveData?: boolean;
  visibleYAxis?: boolean;
  visibleXAxis?: boolean;
  marketTrend: StatusMarketEnum | undefined;
  showYAxisWithFactor?: boolean;
}
const ColoredLineChart = (props: IColoredAreaSplineChartProps) => {
  const chart = useRef<highstock.StockChart>();
  // const isFirstLoad = useRef<boolean>(true);
  const { theme } = useContext(sharedContext);
  const isBullRun = props.marketTrend === StatusMarketEnum.bullMarket;
  const fillColor = useMemo(() => {
    return isBullRun ? 'var(--green)' : 'var(--red)';
  }, [isBullRun]);
  const zones = useMemo(() => {
    const zones: Highcharts.SeriesZonesOptionsObject[] = [];
    if (props.startDateTime)
      zones.push({
        value: props.startDateTime,
        color: 'var(--border)',
        fillColor: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            [0, '#F0F3FA'],
            [1, '#f0f3fa00'],
          ],
        },
      });
    zones.push(
      {
        value: props.endDateTime,
        color: fillColor,
        fillColor: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            isBullRun
              ? [0, 'rgba(var(--greenTooltipRgb), 0.1)']
              : [0, 'rgba(var(--redTooltipRgb), 0.1)'],
            isBullRun
              ? [1, 'rgba(var(--greenTooltipRgb), 0)']
              : [1, 'rgba(var(--redTooltipRgb), 0)'],
          ],
        },
      },
      {
        color: 'var(--border)',
        fillColor: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            [0, '#F0F3FA'],
            [1, '#f0f3fa00'],
          ],
        },
      }
    );
    return zones;
  }, [props.startDateTime, props.endDateTime, isBullRun]);
  useEffect(() => {
    if (!props.data?.length) return;
    let crosshair: any;
    highstock.AST.bypassHTMLFiltering = true;
    chart.current = highstock.stockChart(props.id, {
      accessibility: {
        enabled: true,
      },
      chart: {
        style: {
          fontFamily: 'inherit',
        },
        spacingBottom: 0,
        spacingTop: 0,
        spacingLeft: 0,
        className: 'index-chart',
        backgroundColor: 'transparent',
        height: props.height,
      },
      plotOptions: {
        series: {
          marker: {
            fillColor,
          },
          point: {
            events: {
              mouseOver: function () {
                var chart = this.series.chart,
                  r = chart.renderer,
                  left = chart.plotLeft,
                  top = chart.plotTop,
                  width = chart.plotWidth,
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
                    stroke: 'var(--border)',
                    dashstyle: 'LongDash',
                  })
                  .add();
              },
              mouseOut: function () {
                crosshair.destroy();
              },
            },
          },
          dataLabels: {
            enabled: !!props.hasLiveData,
            useHTML: true,
            formatter: function () {
              if (this.point.index === this.series.data.length - 1) {
                return `<div style="width:24px;height:24px;"><img width="24" heigth="24" src='data:image/svg+xml;charset=utf-8,<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z" transform="translate(12, 12) scale(0)"><animateTransform attributeName="transform" calcMode="spline" type="translate" dur="1.2s" values="12 12;0 0" keySplines=".52,.6,.25,.99" repeatCount="indefinite"/><animateTransform attributeName="transform" calcMode="spline" additive="sum" type="scale" dur="1.2s" values="0;1" keySplines=".52,.6,.25,.99" repeatCount="indefinite"/><animate attributeName="opacity" calcMode="spline" dur="1.2s" values="1;0" keySplines=".52,.6,.25,.99" repeatCount="indefinite"/></path></svg>' alt="pulse-ring"/></div>`;
              }
              return null;
            },
            align: 'center',
            verticalAlign: 'middle',
            crop: false,
            overflow: 'allow',
          },
        },
        areaspline: {
          marker: {
            radius: 2,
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
        enabled: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          if (!props.data) return '';
          if (props.tooltipFormatter) {
            return props.tooltipFormatter(this, props.data);
          }
          let date = '';
          let dataItem = props.data.find((x) => x.date === this.x);
          if (!dataItem) return '';
          else
            date = highstock.dateFormat(
              props.dateFormat ?? '%Y/%m/%d',
              this.x as number
            );
          return createTooltip(
            [{ value: thousondSeparator(this.y, { decimalLength: 0 }) }],
            theme,
            date
          );
        },
      },
      title: {
        text: props.title,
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
        visible: props.visibleYAxis ?? true,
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
          visible: props.visibleYAxis ?? true,
          labels: {
            align: 'left',
            style: {
              fontSize: '13px',
            },
            formatter() {
              return this.value
                ? props.showYAxisWithFactor
                  ? formatNumber(parseFloat(this.value.toString()), {
                      prefix: '',
                    })
                  : thousondSeparator(parseFloat(this.value.toString()))
                : '-';
            },
          },
          lineColor: '#F3F5F9',
          opposite: true,
        },
      ],
      series: [
        {
          dataGrouping: {
            enabled: false,
          },
          type: 'areaspline',
          name: '',
          zoneAxis: 'x',
          zones: zones,
          animation: false,
          data: props.data?.map((x: any) => [x.date, x.value]),
        },
      ],
      // responsive:{
      //   rules:{

      //   }
      // }
    });
    props.onChartReady?.(chart.current);
  }, [props.data]);
  // useEffect(() => {
  //   if (isFirstLoad.current) {
  //     isFirstLoad.current = false;
  //     return;
  //   }
  // }, [isBullRun]);
  return (
    <ChartContainer
      loading={props.loading}
      id={props.id}
      height={props.height}
      noData={props.noData}
    />
  );
};
export default ColoredLineChart;
