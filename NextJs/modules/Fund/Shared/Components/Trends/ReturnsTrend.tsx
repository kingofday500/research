import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import createLegend from 'helpers/utils/createLegend';
import { findDataStartPoint } from 'helpers/utils/date';
import { percentFormula } from 'helpers/utils/formula';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import {
  SeriesOptionsType,
  StockChart,
  dateFormat,
  stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useReturnsTrend from '../../Hooks/useReturnsTrend';
import { ReturnsTrendResult } from '../../Models';
type Boundry = { min: null | number; max: null | number };
const ReturnsTrend = ({
  isSahami,
  tabKey,
  isETF,
  nationalCode,
}: {
  isSahami?: boolean;
  tabKey: string;
  nationalCode: string;
  isETF?: boolean;
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const formattedData = useRef<ReturnsTrendResult[] | null>(null);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const series = useMemo(
    () => [
      {
        name: t('fund'),
        color: 'var(--purple)',
      },
      {
        name: t('symbol'),
        color: 'var(--turquise)',
      },
      {
        name: t('totalIndex'),
        color: 'var(--orange)',
      },
    ],
    []
  );
  const [loading, data] = useReturnsTrend({
    isSahami: isSahami as boolean,
    isETF: isETF,
    id: nationalCode,
  });
  const dataFormatter = useCallback(
    (startDateTime: number, isEtf: boolean): ReturnsTrendResult[] => {
      if (!data) return [];
      let fundStart = findDataStartPoint(startDateTime, data, 'fund');
      let totalIndexStart = findDataStartPoint(
        startDateTime,
        data,
        'totalIndex'
      );
      let symbolStart = findDataStartPoint(startDateTime, data, 'symbol');
      return data
        .filter((c) => c.fund !== null)
        .map((x) => ({
          date: x.date,
          symbol: isEtf ? percentFormula(symbolStart?.symbol, x.symbol) : null,
          fund: percentFormula(fundStart?.fund, x.fund),
          totalIndex: percentFormula(totalIndexStart?.totalIndex, x.totalIndex),
        }));
    },
    [data]
  );
  const calcBoundry = (from?: number, to?: number): Boundry => {
    const isEtf = ~window.location.href.indexOf('/etf');
    if (!formattedData.current || !chartRef.current?.series)
      return { min: null, max: null };
    let fundSeriesIdx = isEtf ? 1 : 0;
    let totalIdx = isEtf ? 2 : 1;
    let boundry = formattedData.current
      .filter((x) => (from ? x.date > from : true) && (to ? x.date < to : true))
      .reduce(
        (prev: Boundry, x) => {
          let values = [];
          if (
            isEtf &&
            x.symbol !== null &&
            (chartRef.current ? chartRef.current?.series[0].visible : true)
          )
            values.push(x.symbol);
          if (
            x.fund !== null &&
            (chartRef.current
              ? chartRef.current?.series[fundSeriesIdx].visible
              : true)
          )
            values.push(x.fund);
          if (
            x.totalIndex !== null &&
            (chartRef.current
              ? chartRef.current?.series[totalIdx].visible
              : true)
          )
            values.push(x.totalIndex);
          if (!values.length) return prev;
          let min = Math.min(...values);
          let max = Math.max(...values);
          return {
            min: prev.min === null ? min : prev.min < min ? prev.min : min,
            max: prev.max === null ? max : prev.max > max ? prev.max : max,
          };
        },
        { min: null, max: null }
      );
    boundry.min = boundry.min !== null ? boundry.min - 5 : 0;
    boundry.max = boundry.max !== null ? boundry.max + 5 : 0;
    return boundry;
  };
  useEffect(() => {
    if (loading || !data) return;
    const isEtf = window.location.href.indexOf('/etf') > -1;
    let minDateTime = new Date();
    minDateTime.setFullYear(minDateTime.getFullYear() - 1);
    formattedData.current = dataFormatter(minDateTime.getTime(), isEtf);
    const initialBoundry = calcBoundry(minDateTime.getTime());
    let chartSeries: SeriesOptionsType[] = [
      {
        type: 'line',
        name: series[0].name,
        data: formattedData.current
          .filter((c) => c.fund !== null)
          .map((x) => [x.date, x.symbol]),
        dataGrouping: {
          enabled: false,
        },
        color: series[0].color,
        showInLegend: true,
        showInNavigator: false,
      },
      {
        type: 'line',
        name: series[1].name,
        data: formattedData.current.map((x) => [x.date, x.fund]),
        dataGrouping: {
          enabled: false,
        },
        color: series[1].color,
        showInNavigator: false,
        showInLegend: true,
      },
      {
        type: 'line',
        name: series[2].name,
        data: formattedData.current.map((x) => [x.date, x.totalIndex]),
        dataGrouping: {
          enabled: false,
        },
        color: series[2].color,
        showInNavigator: false,
        showInLegend: true,
      },
    ];
    let navSeries: SeriesOptionsType[] = [
      {
        type: 'line',
        name: series[0].name,
        data: data.map((x) => [x.date, x.symbol]),
        dataGrouping: {
          enabled: false,
        },
        color: series[0].color,
        showInLegend: false,
      },
      {
        type: 'line',
        name: series[1].name,
        data: data.map((x) => [x.date, x.fund]),
        dataGrouping: {
          enabled: false,
        },
        color: series[1].color,
        showInLegend: false,
      },
      {
        type: 'line',
        name: series[2].name,
        data: data.map((x) => [x.date, x.totalIndex]),
        dataGrouping: {
          enabled: false,
        },
        color: series[2].color,
        showInLegend: false,
      },
    ];
    if (!isEtf) chartSeries = chartSeries.filter((x, idx) => idx !== 0);
    if (!isSahami)
      chartSeries = chartSeries.filter((c) => c.name !== series[2].name);
    const chart = stockChart({
      chart: {
        //height: 330,
        marginTop: 50,
        plotShadow: false,
        spacingLeft: 5,
        spacingRight: 5,
        spacingBottom: 4,
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        // zooming: {
        //   mouseWheel: {
        //     enabled: false
        //   }
        // }
      },
      navigator: {
        enabled: true,
        maskFill: 'rgba(37, 150, 190,0.3)',
        series: navSeries,
        // outlineColor: "transparent",
        outlineColor: 'var(--border)',
        xAxis: {
          labels: {
            enabled: true,
          },
        },
        handles: {
          borderColor: '#73819A',
        },
      },
      rangeSelector: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      title: {
        text: t('returnsTrendChartTitle'),
        align: 'right',
        verticalAlign: 'top',
        style: {
          fontSize: '0.875rem',
          fontWeight: '700',
        },
      },
      credits: {
        enabled: false,
      },
      legend: {
        enabled: true,
        align: 'left',
        verticalAlign: 'top',
        y: -20,
        rtl: true,
        useHTML: true,
        symbolWidth: 0,
        symbolHeight: 0,
        symbolRadius: 0,
        squareSymbol: false,
        labelFormatter: function () {
          return createLegend(
            this.name,
            (chartSeries as any).at(this.index)?.color as string,
            'square'
          );
        },
      },
      xAxis: {
        crosshair: chartCrosshair(theme),
        min: filter.dates[0]?.getTime(),
        max: data.filter((c) => c.fund !== null).at(-1)?.date,
        tickColor: 'var(--border)',
        lineColor: 'var(--border)',
        labels: {
          style: {
            fontWeight: '400',
            fontSize: '13px',
          },
        },
        events: {
          afterSetExtremes: function (x) {
            formattedData.current = dataFormatter(x.min, isEtf);
            let boundry = calcBoundry(x.min, x.max);
            chartRef.current?.yAxis?.[0].setExtremes(
              boundry.min ?? undefined,
              boundry.max ?? undefined
            );
            if (isEtf) {
              this.series[0]?.setData(
                formattedData.current.map((x) => [x.date, x.symbol])
              );
              this.series[1]?.setData(
                formattedData.current.map((x) => [x.date, x.fund])
              );
              this.series[2]?.setData(
                formattedData.current.map((x) => [x.date, x.totalIndex])
              );
            } else {
              this.series[0]?.setData(
                formattedData.current.map((x) => [x.date, x.fund])
              );
              this.series[1]?.setData(
                formattedData.current.map((x) => [x.date, x.totalIndex])
              );
            }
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
                  range: s.range,
                  dates: [new Date(x.min), new Date(x.max)],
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
          crosshair: chartCrosshair(theme),
          min: initialBoundry.min,
          max: initialBoundry.max,
          showLastLabel: true,
          opposite: false,
          endOnTick: false,
          startOnTick: false,
          labels: {
            formatter: function () {
              if (this.value)
                return thousondSeparator(this.value as number, { suffix: '%' });
              else return '';
            },
            style: {
              color: 'var(--text)',
              fontSize: '13px',
            },
          },
          title: {
            text: '',
            style: {
              color: 'var(--text)',
            },
          },
        },
      ],
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        backgroundColor: 'transparent',
        borderRadius: 0,
        borderWidth: 0,
        formatter(t) {
          let items: any[] = [];
          for (let p of this.points ?? []) {
            items.push({
              value: p.y,
              color: (chartSeries as any)[p.series.index].color as string,
              colorForValue: false,
              name: p.series.name,
              redGreenMode: true,
              suffix: '%',
            });
          }
          return createTooltip(
            items,
            theme,
            dateFormat('%Y/%m/%d', this.x as number)
          );
        },
      },
      plotOptions: {
        series: {
          events: {
            legendItemClick: function (event) {
              event.preventDefault();
              var chart = this.chart;
              var seriesIndex = this.index;
              var series = chart.series[seriesIndex];
              if (series.visible) {
                series.hide();
              } else {
                series.show();
              }
              let min = filter.dates[0]?.getTime();
              let max = filter.dates[1]?.getTime();
              const newBoundry = calcBoundry(min, max);
              chartRef.current?.yAxis?.[0].setExtremes(
                newBoundry.min ?? undefined,
                newBoundry.max ?? undefined
              );
            },
          },
        },
        column: {
          pointPadding: 0,
          groupPadding: 0,
          borderWidth: 2,
        },
      },
      series: chartSeries,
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
              // yAxis: {
              //   labels: {
              //     enabled: false
              //   }
              // },
              legend: {
                align: 'right',
                alignColumns: false,
                y: -10,
                x: 0,
                itemMarginBottom: 5,
              },
              // legend: {
              //   alignColumns: false,
              // },
            },
          },
        ],
      },
    });
    setTabInfo(tabKey, {
      chart,
      minDate: data[0].date,
      maxDate: data[data.length - 1].date,
    });
  }, [data]);

  return (
    <ChartContainer
      id={chartId}
      height={400}
      loading={loading}
      noData={!loading && !data?.length}
    />
  );
};
export default ReturnsTrend;
