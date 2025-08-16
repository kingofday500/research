import { apiMaskAddresses } from 'config/api/addresses';
import { getInstrumentColor } from 'helpers/utils/color';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomImage from 'modules/Shared/Components/CustomImage';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import context from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import useDebounceFunction from 'modules/Shared/Hooks/useDebounceFunction';
import styles from 'public/styles/app/option/market-map/chart-tooltip.module.scss';
import { useContext, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useHoveredData from '../Hooks/useHoveredData';
const Tooltip = () => {
  const data = useHoveredData();
  const controller = useRef<AbortController>();
  const { theme } = useContext(context);
  const { t } = useTranslation();
  const [getChartData, loading, res] = useApi<[string, number][]>();
  const [waiting, debounedGetChartData] = useDebounceFunction({
    func: () => {
      if (controller.current && loading) {
        controller.current.abort();
      }
      controller.current = new AbortController();
      //setResult([]);
      getChartData.get(
        `${apiMaskAddresses.optionMarketMapTodayClosingPriceHistory}?isin=${data?.data?.instrumentIsin}`,
        {
          cachingLifeTimeInSeconds: 600,
          abourtSignal: controller.current?.signal,
        }
      );
    },
    delay: 200,
  });
  useEffect(() => {
    if (!res || !data || !data?.data) return;
    let firstItem = res.find((x) => x[1] !== null);
    let seriesData =
      res.map((x) => {
        let valueChange = firstItem && x[1] ? x[1] - (firstItem[1] ?? 0) : 0;
        return {
          value: x[1] ? x[1] - (data.data?.closingPriceYesterday ?? 0) : x[1],
          date: new Date(x[0]).getTime(),
          percentageChange:
            firstItem && firstItem[1]
              ? (100 * valueChange) / (firstItem[1] ?? 0)
              : 0,
        };
      }) ?? [];
    let crosshair: Highcharts.SVGElement;
    stockChart({
      chart: {
        height: 30,
        width: 90,
        renderTo: 'today-history-chart',
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        spacing: [0, 0, 0, 0],
        margin: [0, 0, 0, 0],
        animation: false,
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
      },
      plotOptions: {
        series: {
          // marker: {
          // },
          animation: false,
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
                    ['L', left + x, top + height / 2],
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
          const dt: any = this.points?.[0];
          if (!dt) return '';
          let dataItem = seriesData.find((x) => x.date === this.x);
          let date = new Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(dt.x); // Highcharts.dateFormat("%H:%M", parseFloat(data.x?.toString() ?? "0"))
          return createTooltip(
            [
              {
                value:
                  data && dt.y !== null
                    ? thousondSeparator(
                        dt.y + data.data?.closingPriceYesterday,
                        { decimalLength: 0 }
                      )
                    : '-',
              },
              {
                value:
                  data && dt.y !== null
                    ? thousondSeparator(dataItem?.percentageChange, {
                        suffix: '%',
                      })
                    : '-',
              },
            ],
            theme,
            date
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
        lineWidth: 1,
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        labels: {
          enabled: false,
        },
      },
      yAxis: {
        labels: {
          enabled: false,
        },
        gridLineWidth: 0,
        plotLines: [
          {
            color: 'var(--border)',
            width: 1,
            value: 0,
            dashStyle: 'LongDash',
          },
        ],
      },
      series: [
        {
          type: 'areaspline',
          name: '',
          color: 'var(--green)',
          negativeColor: 'var(--red)',
          threshold: 0,
          fillColor: {
            linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [
              [0, 'rgba(0, 169, 127, 0.1)'],
              [1, 'rgba(2, 195, 164, 0)'],
            ],
          },
          negativeFillColor: {
            linearGradient: { x1: 0, y1: 1, x2: 0, y2: 0 },
            stops: [
              [0, 'rgba(247, 82, 95, 0.1)'],
              [1, 'rgba(247, 82, 95, 0)'],
            ],
          },
          data: seriesData.map((x) => [x.date, x.value]),
        },
      ],
    });
  }, [res]);
  useEffect(() => {
    if (data?.data) debounedGetChartData();
  }, [data?.data?.instrumentIsin]);
  if (!data?.data) return null;
  return (
    <div
      className={`${styles['chart-tooltip']} ${styles[data?.position]}`}
      id="heatmap-tooltip"
      dir="rtl"
    >
      <section className={styles.heading}>
        {data.data.symbol}
      </section>
      <section className={styles.body}>
        <span className={styles.name}>
          <CustomImage
            avatar
            src={data.data.icon ?? null}
            width={24}
            height={24}
            alt={data.data.name}
          />
          <span
            style={{ color: getInstrumentColor(data.data.optionTypeColor) }}
          >
            {data.data.name}
          </span>
        </span>
        <ChartContainer
          height={30}
          width={100}
          id="today-history-chart"
          loading={loading || waiting}
          noData={!res?.length}
          empty={{
            type: 2,
            size: 30,
            noText: true,
          }}
        />
        <span className={styles['last-price']}>
          <label>{t('lastPrice')}</label>
          <span className={styles.values}>
            <strong>{thousondSeparator(data.data.lastPrice)}</strong>
            {data.data.lastPriceChangePercent != null && (
              <RedGreenText value={data.data.lastPriceChangePercent}>
                {thousondSeparator(data.data.lastPriceChangePercent, {
                  suffix: '%',
                })}
              </RedGreenText>
            )}
          </span>
        </span>
      </section>
    </div>
  );
};
export default Tooltip;
