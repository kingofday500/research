import { CandleData } from 'helpers/models';
import { conditionalColor } from 'helpers/utils/color';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import {
  PointOptionsObject,
  SeriesOptionsType,
  stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import { ApexDateValue } from 'modules/Shared/Models';
import { useContext, useEffect } from 'react';

export type IndexItem = ApexDateValue & {
  percentageChange: number;
} & PointOptionsObject;

const CandleChart = ({
  chartData,
  closingPriceYesterday,
}: {
  chartData: CandleData[];
  closingPriceYesterday: any;
}) => {
  const { theme } = useContext(sharedContext);
  useEffect(() => {
    let crosshair: Highcharts.SVGElement;
    if (!chartData) return;
    const chartSeries = [
      {
        type: 'candlestick',
        name: '',
        color: 'var(--red)',
        upColor: 'var(--green)',
        negativeColor: 'var(--red)',
        // threshold: 0,
        data: chartData,
        dataGrouping: {
          enabled: false,
        },
        yAxis: 1,
      },
    ] as SeriesOptionsType[];

    stockChart({
      chart: {
        renderTo: 'candle-price-today',
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        spacingBottom: 0,
        spacingTop: 10,
        spacingLeft: 0,
      },
      plotOptions: {
        candlestick: {
          color: 'var(--red)',
          upColor: 'var(--green)',
          lineWidth: 1,
          states: {
            hover: {
              // color: "yellow",
              lineColor: 'gray',
              lineWidth: 0.3,
            },
          },
        },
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
                    ['L', left + x, top + height / 2 + 25],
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
        },
        areaspline: {
          marker: {
            radius: 2,
          },
          lineWidth: 1,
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
        //crosshair: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          const dt: any = this.points?.[0];
          const candleValues: any = this.point;
          if (!dt) return '';
          let date = '';
          let percentChange = closingPriceYesterday
            ? (100 * (dt.y - closingPriceYesterday)) /
              (closingPriceYesterday ?? 0)
            : 0;
          date = new Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(new Date(this.key!));
          const changeRow = `<span style="font-size:.8125rem;display:flex;flex-flow:column;justify-content:space-between;">
                    <span style="color:${conditionalColor(percentChange, theme)};">${thousondSeparator(percentChange, { suffix: '%' })}</span>
                    </span>`;
          const candleData = `<span style="font-size:.8125rem;display:flex;flex-flow:column;justify-content:space-between">
                        <span style="margin-top:2px"><span style="margin-right:8px;color:var(--gray)">Open</span>${thousondSeparator(
                          candleValues.open
                        )}</span>
                        <span style="margin-top:2px"><span style="margin-right:8px;color:var(--gray)">High</span>${thousondSeparator(
                          candleValues.high
                        )}</span>
                        <span style="margin-top:2px"><span style="margin-right:8px;color:var(--gray)">Low</span>${thousondSeparator(
                          candleValues.low
                        )}</span>
                        <span style="margin-top:2px"><span style="margin-right:8px;color:var(--gray)">Close</span>${thousondSeparator(
                          candleValues.close
                        )}</span>
                    <span>`;

          return createTooltip(
            [changeRow, candleData],
            theme,
            date,
            '',
            '11px',
            '1'
          );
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
        type: 'datetime',
        crosshair: false,
        startOnTick: true,
        lineWidth: 0,
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        labels: {
          enabled: false,
        },
      },
      yAxis: [
        {
          labels: {
            enabled: false,
          },
          gridLineWidth: 0,
          plotLines: [
            {
              color: 'var(--border)',
              width: 1,
              value: 0,
              dashStyle: 'Solid',
              //label:util.commaThousondSeperator(data.closingPriceToday)
            },
          ],
        },
        {
          gridLineWidth: 0,
          offset: 20,
          labels: {
            enabled: false,
          },
          plotLines: [
            {
              color: 'var(--border)',
              width: 1,
              value: closingPriceYesterday!,
              dashStyle: 'LongDash',
            },
          ],
        },
      ],
      series: chartSeries,
    });
  }, []);
  return (
    <ChartContainer
      id="candle-price-today"
      loading={false}
      height={190}
      noData={!chartData || !chartData.length}
    />
  );
};

export default CandleChart;
