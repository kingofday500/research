import config from 'config';
import negativePositiveSymbolsFilter from 'config/api/realData/negativePositiveSymbols.json';
import { navigateToMarketMap } from 'config/routes';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, stockChart } from 'highcharts/highstock';
import { INegativePositiveSymbolResultHook } from 'modules/MarketOverview/Hooks/useNegativePositiveSymbol';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CombinedProgressesWithLabels from 'modules/Shared/Components/CombinedProgressesWithLabels';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import More from 'modules/Shared/Components/More';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card } from 'react-kod';

const NegativePositiveSymbols = ({
  chartId,
  data,
}: {
  chartId: string;
  data: INegativePositiveSymbolResultHook;
}) => {
  const { t } = useTranslation();
  const router = useRouter();
  const [chartRef, setChartRef] = useState<StockChart | null>(null);

  useEffect(() => {
    if (!data) return;
    let crosshair: Highcharts.SVGElement;
    const chart = stockChart({
      chart: {
        style: {
          fontFamily: 'inherit',
        },
        spacingBottom: 20,
        spacingLeft: 0,
        //marginLeft: 5,
        height: 331,
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        marginLeft: 50,
        // zooming: {
        //   mouseWheel: {
        //     enabled: false,
        //   },
        // },
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        padding: 0,
        borderRadius: 10,
        // borderWidth: 0,
        // shared:true,
        backgroundColor: 'var(--bg)',
        formatter: function () {
          let tooltipArray: string[] = [];
          const date = new Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(new Date(this.x as number));
          if (this.points && this.points.length > 0) {
            const data = this.points.map((point) => {
              return {
                value: point.y,
                color: point.color,
                name: point.series.name,
              };
            });
            data.forEach((point) => {
              tooltipArray.push(
                chartTooltipWrapper(
                  `${point.value}`,
                  undefined,
                  undefined,
                  `font-weight: 700;margin:1px; color: ${point.color}`
                )
              );
            });
          }
          return [`${chartTooltipWrapper(date)}`, ...tooltipArray];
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
      legend: {},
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
      xAxis: {
        type: 'datetime',
        crosshair: false,
        lineWidth: 1,
        tickWidth: 0,
        labels: {
          style: {
            fontSize: '13px',
          },
        },
      },
      time: {
        useUTC: false,
      },
      yAxis: [
        {
          gridLineWidth: 0,
          lineWidth: 0,
          lineColor: 'var(--border)',
          opposite: false,
          showLastLabel: true,
          labels: {
            align: 'center',
            style: {
              fontSize: '13px',
            },
          },
        },
      ],
      series: data.series,
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.sm,
            },
            chartOptions: {
              chart: {
                marginLeft: 35,
              },
              // series: [
              //   {
              //     name: '4- >',
              //   },
              //   {
              //     name: t('betweenMinusOneAndMinusFour'),
              //   },
              //   {
              //     name: t('betweenOneAndMinusOne'),
              //   },
              //   {
              //     name: t('betweenOneAndFour'),
              //   },
              //   {
              //     name: '< 4+',
              //   },
              // ] as SeriesOptionsType[],
            },
          },
        ],
      },
    });
    setChartRef(chart);
  }, [data]);

  return (
    <Card
      data-testid="negative-positive-symbols"
      id="negative-positive-symbols"
      className={styles.negativePositiveSymbols}
      title={
        <>
          <h3>{t('numberOfNegativePositiveSymbols')}</h3>
          <div className={styles.legendsHeader}>
            {t('clickToSeeInstrumentRange')}
          </div>
        </>
      }
      extra={
        <More
          href={navigateToMarketMap({
            filters: negativePositiveSymbolsFilter.filters,
          })}
          target={'_self'}
        >
          {t('marketMap')}
        </More>
      }
    >
      {!data ? (
        <div></div>
      ) : (
        <div className={styles.wrapperChartLegend}>
          <CustomLegends
            chart={chartRef}
            legends={data?.series.map((item, idx) => {
              return {
                key: item.custom?.key,
                color: item.custom?.color,
                name: item?.name,
                mobileName: item?.custom?.mobileName,
                // symbolType: 'circle',
                seriesIndex: idx,
                onClick(idx) {
                  const getValueRange: { [key: string]: string } = {
                    [data.series[0].custom?.key]:
                      `[${data.series[0].custom?.legendRange}]`,
                    [data.series[1].custom?.key]:
                      `[${data.series[1].custom?.legendRange}]`,
                    [data.series[2].custom?.key]:
                      `[${data.series[2].custom?.legendRange}]`,
                    [data.series[3].custom?.key]:
                      `[${data.series[3].custom?.legendRange}]`,
                    [data.series[4].custom?.key]:
                      `[${data.series[4].custom?.legendRange}]`,
                  };

                  router.push(
                    navigateToMarketMap({
                      filters: [
                        ...negativePositiveSymbolsFilter.filters,
                        {
                          columnId: 60,
                          value: getValueRange[this.key],
                        },
                      ],
                    })
                  );
                },
              };
            })}
            rendererItem={(x) => (
              <Button
                data-testid="legend-button"
                style={{
                  backgroundColor: x.color,
                }}
              >
                <span>{x.name}</span>
              </Button>
            )}
          />
          <ChartContainer
            loading={false}
            id={chartId}
            height={331}
            noData={!data?.series || !data.series.length || !data.lastItem}
          />
        </div>
      )}

      <CombinedProgressesWithLabels
        items={
          data?.lastItem?.map((x: any, idx) => ({
            color: data?.series[idx].custom?.color,
            percent: (x / data.lastItemSum) * 100,
            text: `(${((x / data.lastItemSum) * 100).toFixed(0)}%)${x}`,
          })) ?? []
        }
      />
    </Card>
  );
};
export default NegativePositiveSymbols;
