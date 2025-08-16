import { conditionalColor } from 'helpers/utils/color';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, stockChart } from 'highcharts/highstock';
import FilterFileds from 'modules/MarketOverview/Components/Shared/FilterFileds';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import {
  ReactNode,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  data: { candleData: number[][]; lineData: number[][] };
  extraFilterField?: ReactNode;
  extraButton?: ReactNode | null;
  height?: number;
  mobileHeight?: number;
  compareWithIndexIndustry?: boolean;
  chartId: string;
}
const CombinationLineAndCandleChart = forwardRef(
  (
    {
      data,
      extraFilterField,
      extraButton = null,
      height = 140,
      mobileHeight = 290,
      compareWithIndexIndustry = false,
      chartId,
    }: Props,
    ref
  ) => {
    const { t } = useTranslation();
    const { theme } = useContext(sharedContext);
    const [checked, setChecked] = useState(false);
    const chartRef = useRef<StockChart | null>(null);

    const candelTooltipData = data.candleData?.map((x) => {
      let firstItem = data.candleData?.find((x) => x[4] !== null);
      let valueChange = firstItem && x[4] ? x[4] - (firstItem[1] ?? 0) : 0;
      let percentageChange = firstItem?.[1]
        ? (100 * valueChange) / (firstItem[1] ?? 0)
        : 0;
      return {
        date: x[0],
        valueChange,
        percentageChange,
      };
    });

    const handleChange = (checked: boolean) => {
      if (!chartRef.current) {
        return;
      }
      const chart = chartRef.current;
      chart.series[1].setVisible(checked);
      setChecked(checked);
    };

    useImperativeHandle(ref, () => ({
      getChartInstance: chartRef.current,
    }));

    useEffect(() => {
      if (!data) return;

      let crosshair: Highcharts.SVGElement;
      chartRef.current = stockChart(chartId, {
        chart: {
          events: {
            load: function () {
              this.series[0].points.forEach((point, idx) => {
                // console.log("asdasdasdasd",point);
                if (point.graphic?.element) {
                  point.graphic.element.setAttribute(
                    'data-testid',
                    `series-point-${idx}`
                  );
                }
              });
            },
          },
          backgroundColor: 'var(--bg)',
          style: {
            fontFamily: 'inherit',
          },
          spacingBottom: 0,
          spacingRight: 20,
          spacingLeft: 0,
        },

        plotOptions: {
          candlestick: {
            color: 'var(--red)',
            upColor: 'var(--green)',
            lineColor: 'black',
            lineWidth: 0,
            states: {
              hover: {
                lineColor: 'gray',
                lineWidth: 0.3,
              },
            },
          },

          series: {
            marker: {
              fillColor: 'var(--blue)',
            },
            point: {
              events: {
                mouseOver: function () {
                  const chart = this.series.chart;
                  const r = chart.renderer;
                  const left = chart.plotLeft;
                  const top = chart.plotTop;
                  const height = chart.plotHeight;
                  const x = this.plotX ?? 0;

                  crosshair = r
                    .path([
                      ['M', left + x, top],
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
          },
        },
        tooltip: {
          enabled: true,
          useHTML: true,
          shadow: false,
          borderWidth: 0,
          backgroundColor: 'transparent',
          formatter: function () {
            const date = new Intl.DateTimeFormat('fa-IR', {
              hour: '2-digit',
              minute: '2-digit',
            }).format(new Date(this.x as number));
            const candledataItem = candelTooltipData.find(
              (x) => x.date === this.x
            );
            const lineTooltip = chartTooltipWrapper(
              `
              <div>
                ${
                  this?.points?.[1]?.y
                    ? `<div style='display:flex;gap:.1875rem;'>${thousondSeparator(
                        this?.points?.[1]?.y!,
                        { decimalLength: 0 }
                      )}</div>
                  <span style="font-size:.75rem; color:${conditionalColor(
                    candledataItem?.percentageChange,
                    theme
                  )};">${thousondSeparator(candledataItem?.percentageChange, {
                    suffix: '%',
                  })}</span>
                   <span style="font-size:.625rem;margin-left:8px;  color:${conditionalColor(
                     candledataItem?.valueChange,
                     theme
                   )};">${thousondSeparator(candledataItem?.valueChange, {
                     decimalLength: 0,
                   })}</span>`
                    : ''
                }
                <div style='display:flex;gap:.1875rem; color:var(--blue)'>
                  <span>${t('baseCurrency')}</span>${formatNumber(this.y!, {
                    prefix: '',
                  })}
                </div>
                <span style="opacity: 0.5">${date}</span>`,
              undefined,
              '',
              'justify-content:space-between'
            );
            return `
                <div id="additional-content" style="display:flex;flex-direction:row;gap:2px;font-size:.8125rem">
                ${lineTooltip}
                </div>
                </div>
              `;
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
        time: {
          useUTC: false,
        },
        legend: {
          enabled: false,
        },
        xAxis: {
          type: 'datetime',
          endOnTick: false,
          showLastLabel: true,
          labels: {
            style: {
              fontSize: '13px',
            },
            formatter: function () {
              const date = new Intl.DateTimeFormat('fa-IR', {
                hour: '2-digit',
                minute: '2-digit',
              }).format(new Date(this.value as number));
              return `${date}`;
            },
          },
          crosshair: false,
          lineWidth: 1,
          tickWidth: 0,
          lineColor: 'var(--border)',
          tickColor: 'var(--border)',
        },
        yAxis: [
          {
            gridLineWidth: 0,
            lineWidth: 0,
            showLastLabel: true,
            labels: {
              y: 3,
              x: -10,
              style: {
                fontSize: '13px',
                visibility: 'visible',
                transform: 'translateX(10px)',
              },
              formatter() {
                return formatNumber(this.value as number, { prefix: '' });
              },
            },
            lineColor: 'var(--blue)',
            opposite: false,
            plotLines: [
              {
                color: '#e6e6e6',
                dashStyle: 'LongDash',
                value: 0,
                width: 1,
                zIndex: 2,
              },
            ],
          },
          {
            gridLineWidth: 0,
            opposite: true,
            labels: {
              x: 20,
              style: {
                fontSize: '.6875rem',
                transform: 'translateX(-10px)',
              },
              formatter() {
                return thousondSeparator(this.value as number, {
                  suffix: '',
                });
              },
            },
          },
        ],
        series: [
          {
            type: 'spline',
            name: '',
            lineWidth: 2,
            data: data.lineData,
            yAxis: 0,
            dataGrouping: {
              enabled: false,
            },
          },
          {
            type: 'candlestick',
            name: '',
            visible: false,
            className: `data-testid-candlestick`,
            dataLabels: {
              borderColor: 'red',
            },
            data: data.candleData,
            dataGrouping: {
              enabled: false,
            },
            yAxis: 1,
          },
        ],
      });
    }, []);

    return (
      <div>
        <FilterFileds
          extraFilterField={extraFilterField}
          onChange={handleChange}
          checked={checked}
          label={t(
            compareWithIndexIndustry
              ? 'compareWithIndexIndustry'
              : 'comparisonWithIndex'
          )}
          id="comparisonWithIndex"
          data-testid="comparison-with-index"
          extraButton={extraButton}
        />
        <ChartContainer
          loading={false}
          id={chartId}
          // data-testid="combination-line-and-candle-chart"
          height={height}
          mobileHeight={mobileHeight}
          noData={data.lineData?.length === 0 && data.candleData?.length === 0}
        />
      </div>
    );
  }
);

CombinationLineAndCandleChart.displayName = 'CombinationLineAndCandleChart';
export default CombinationLineAndCandleChart;
