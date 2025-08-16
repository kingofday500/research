import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import createLegend from 'helpers/utils/createLegend';
import { formatNumber } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, dateFormat, stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import StatisticalIcon from 'modules/Shared/Components/Icons/StatisticalIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import { useContext, useEffect, useMemo, useRef } from 'react';
import ReactDOMServer from 'react-dom/server';
import { useTranslation } from 'react-i18next';
import useNetAssetValueLeverage from '../../Hooks/useNetAssetValueLeverage';

const NetAssetValueLeverage = ({ tabKey, nationalCode }: { tabKey: string, nationalCode: string }) => {
  const chartRef = useRef<StockChart | null>(null);
  const [loading, data] = useNetAssetValueLeverage(nationalCode);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  useEffect(() => {
    if (loading || !data) return;
    let minDateTime = new Date();
    minDateTime.setFullYear(minDateTime.getFullYear() - 1);
    let crosshair: Highcharts.SVGElement;
    const minDate = data[0]?.date;
    const maxDate = data[data.length - 1]?.date;
    const chart = stockChart({
      chart: {
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        height: 330,
        spacingBottom: 0,
        marginLeft: 65,
        spacingLeft: 0,
      },
      plotOptions: {
        series: {
          marker: {
            fillColor: 'var(--purple)',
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
        },
        areaspline: {
          fillColor: {
            linearGradient: {
              x1: 0,
              y1: 0,
              x2: 0,
              y2: 1,
            },
            stops: [
              [0, '#f4f9fb'],
              [1, 'var(--bg)'],
            ],
          },
          marker: {
            radius: 2,
          },
          lineColor: 'var(--purple)',
          lineWidth: 2,
          states: {
            hover: {
              lineWidth: 1,
            },
          },
          threshold: null,
        },
        column: {
          stacking: 'normal',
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
          const point: any = this.points?.[0];
          const pointData = data.find((item) => item.date === point.x);
          if (!data) return '';
          let date = dateFormat(
            '%Y/%m/%d',
            parseFloat(pointData?.date?.toString() ?? '0')
          );
          return chartTooltipWrapper(
            `<div style="color:${'var(--purple)'};font-size:.8125rem; display:flex;width:110px;justify-content:space-between;margin-bottom:2px"> ${ReactDOMServer.renderToString(
              <ManageNumber
                type='bigNum'
                value={pointData?.value}
              />
            )} <span style="color:${'var(--purple)'};">${t(
              'totalLeveraged'
            )}</span></div>
            <div style="color:var(--turquise);font-size:.8125rem; display:flex;width:110px;justify-content:space-between;margin-bottom:2px;">${formatNumber(
              pointData?.valueMutual,
              { prefix: '' }
            )}
            <span>${t('normal')}</span></div>
            <div style="color:var(--pink);font-size:.8125rem; display:flex;width:110px;justify-content:space-between;margin-bottom:2px">
            ${formatNumber(pointData?.valueEtf ?? null, {
              prefix: '',
            })}  <span>${t('excellent')}</span></div>
          <span style="font-size:.8125rem" class="date">${date}</span>`,
            theme
          );
        },
      },
      title: {
        text: t('netAssetValue'),
        align: 'right',
        style: {
          fontWeight: '700',
          fontSize: '14',
        },
      },
      credits: {
        enabled: false,
      },
      navigator: {
        enabled: true,
        maskFill: 'rgba(37, 150, 190,0.3)',
        xAxis: {
          labels: {
            enabled: true,
          },
        },
      },
      rangeSelector: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      legend: {
        enabled: true,
        align: 'left',
        verticalAlign: 'top',
        y: -20,
        x: 20,
        rtl: true,
        useHTML: true,
        symbolWidth: 0,
        symbolHeight: 0,
        symbolRadius: 0,
        squareSymbol: false,
        // itemMarginBottom: 30,

        labelFormatter: function () {
          return createLegend(
            this.name,
            this.index === 0
              ? 'var(--purple)'
              : this.index === 1
                ? 'var(--turquise)'
                : 'var(--pink)',
            this.index === 0
              ? 'square'
              : ReactDOMServer.renderToString(
                <StatisticalIcon
                  color={this.index === 1 ? 'var(--turquise)' : 'var(--pink)'}
                />
              )
          );
        },
      },
      xAxis: {
        type: 'datetime',
        crosshair: chartCrosshair(theme),
        lineWidth: 1, // STEP TWO
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        showFirstLabel: false,
        min:
          filter.range === ChartRangeType.All
            ? minDate
            : filter.dates[0]?.getTime(),
        max:
          filter.range === ChartRangeType.All
            ? maxDate
            : filter.dates[1]?.getTime(),
        labels: {
          style: {
            fontSize: '13px',
          },
        },
        events: {
          afterSetExtremes: function (x) {
            setFilter((s) => {
              if (s.updating)
                return {
                  ...s,
                  updating: false,
                };
              let min = s.dates[0]?.getTime();
              let max = s.dates[1]?.getTime();
              if (
                (min && Math.abs(min - x.min) > 3600000) ||
                (max && Math.abs(max - x.max) > 3600000)
              )
                return {
                  updateCharts: false,
                  updating: false,
                  range: null,
                  dates: [
                    x.min ? new Date(x.min) : null,
                    x.max ? new Date(x.max) : null,
                  ],
                };
              else
                return {
                  ...s,
                  updating: false,
                  updateCharts: false,
                };
            });
          },
        },
      },
      yAxis: [
        {
          // offset:200,
          gridLineWidth: 0,
          lineWidth: 0,
          crosshair: chartCrosshair(theme),
          showLastLabel: true,
          showFirstLabel: true,
          endOnTick: true,
          labels: {
            formatter() {
              return this.value !== null
                ? formatNumber(this.value as number, { prefix: '' })
                : this.value;
            },
            style: {
              fontSize: '13px',
            },
          },
          lineColor: '#F3F5F9',
          opposite: false,
        },
      ],
      series: [
        {
          type: 'areaspline',
          name: t('totalLeveragedFundValue'),
          data: data.map((x) => [x.date, x.value]),
        },
        {
          type: 'column',
          name: t('valueOfNormalUnits'),
          data: data.map((x) => [x.date, x.valueMutual]),
          color: 'var(--turquise)',
        },
        {
          type: 'column',
          name: t('valueOfPremiumUnits'),
          data: data.map((x) => [x.date, x.valueEtf]),
          color: 'var(--pink)',
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.md,
            },
            chartOptions: {
              chart: {
                marginTop: 100,
              },
              yAxis: {
                labels: {
                  enabled: true,
                },
              },
              legend: {
                align: 'right',
                alignColumns: false,
                y: -10,
                x: 0,
                itemMarginBottom: 5,
              },
            },
          },
        ],
      },
    });
    chartRef.current = chart;
    setTabInfo(tabKey, {
      chart,
      minDate,
      maxDate,
    });
    chartRef.current = chart;
  }, [data]);
  return (
    <ChartContainer
      id={chartId}
      height={330}
      loading={loading}
      noData={!loading && !data?.length}
    />
  );
};
export default NetAssetValueLeverage;
