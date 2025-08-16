import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { TooltipItem } from 'helpers/models';
import createLegend from 'helpers/utils/createLegend';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import {
  DashStyleValue,
  SeriesOptionsType,
  StockChart,
  XAxisPlotLinesOptions,
  dateFormat,
  stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import { useContext, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import usePriceTrend from '../../Hooks/usePriceTrend';
import { PlotLineTypesEnum } from '../../Models';
const PriceTernd = ({
  tabKey,
  isETF,
  nationalCode,
}: {
  tabKey: string;
  isETF?: boolean;
  nationalCode: string;
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const {
    loading,
    data,
    series,
    getProfitSharingData,
    getUnitDecompositionData,
    handlePlotLineLabel,
    calcBoundry,
    handlePlotLineLegend,
  } = usePriceTrend({ isETF: isETF, id: nationalCode! });
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  useEffect(() => {
    if (loading || !data) return;
    let boundry = calcBoundry(filter.dates[0]?.getTime());
    let chartSeries: SeriesOptionsType[] = [
      {
        type: 'line',
        name: series.issuedPrcie.name,
        data: data
          .filter((x) => x.sellNavPerShare !== null)
          .map((x) => [x.date, x.sellNavPerShare]),
        color: series.issuedPrcie.color,
        showInNavigator: true,
        dataGrouping: { enabled: false },
        marker: {
          enabled: false,
        },
      },
      {
        type: 'line',
        data: data
          .filter((x) => x.purchaseNavPerShare !== null)
          .map((x) => [x.date, x.purchaseNavPerShare]),
        name: series.cancellationPrice.name,
        color: series.cancellationPrice.color,
        dataGrouping: { enabled: false },
        showInNavigator: true,
        marker: {
          enabled: false,
        },
      },
      {
        type: 'line',
        data: data
          .filter((x) => x.finalPrice !== null)
          .map((x) => [x.date, x.finalPrice]),
        name: series.finalPrice.name,
        color: series.finalPrice.color,
        dataGrouping: { enabled: false },
        showInNavigator: true,
        marker: {
          enabled: false,
        },
      },
      {
        type: 'line',
        name: series.statisticalPrice.name,
        data: data
          .filter((x) => x.statisticalPrice !== null)
          .map((x) => [x.date, x.statisticalPrice]),
        color: series.statisticalPrice.color,
        dataGrouping: { enabled: false },
        showInNavigator: true,
        marker: {
          enabled: false,
        },
      },
      {
        type: 'scatter',
        name: series.sharingProfit.name,
        color: series.sharingProfit.color,
        data: getProfitSharingData(data, boundry.min),
        dataGrouping: { enabled: false },
        lineWidth: 0,
        marker: {
          enabled: false,
        },
      },
      {
        type: 'scatter',
        name: series.unitDecomposition.name,
        color: series.unitDecomposition.color,
        data: getUnitDecompositionData(data, boundry.min),
        dataGrouping: { enabled: false },
        lineWidth: 0,
        marker: {
          enabled: false,
        },
      },
    ];
    if (!isETF) chartSeries = chartSeries.filter((x, idx) => idx !== 2);
    const minDate = data[0]?.date;
    const maxDate = data[data.length - 1]?.date;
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
      },
      navigator: {
        enabled: true,
        maskFill: 'rgba(37, 150, 190,0.3)',
        series: {
          fillOpacity: 0.05,
        },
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
      title: {
        text: t('priceTrendTitle'),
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
        itemMarginBottom: 20,
        labelFormatter: function () {
          let shape = '';
          const sery = Object.values(series).find((x) => x.name === this.name);
          switch (this.name) {
            case series.issuedPrcie.name:
            case series.cancellationPrice.name:
              shape = 'square';
              break;
            case series.sharingProfit.name:
              shape = 'dash';
              break;
            case series.unitDecomposition.name:
              shape = 'dot';
              break;
            default:
              shape = 'square';
              break;
          }
          return createLegend(this.name, sery?.color || '#000000', shape);
        },
      },
      xAxis: {
        crosshair: chartCrosshair(theme),
        min:
          filter.range === ChartRangeType.All
            ? minDate
            : filter.dates[0]?.getTime(),
        max:
          filter.range === ChartRangeType.All
            ? maxDate
            : filter.dates[1]?.getTime(),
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
        plotLines: data
          .filter(
            (x) => x.unitDecomposition !== null || x.profitSharing !== null
          )
          .map((x, idx) => {
            let dashStyle: DashStyleValue = 'Solid';
            let type;
            if (x.unitDecomposition !== null && x.profitSharing !== null) {
              dashStyle = 'LongDashDot';
              type = PlotLineTypesEnum.Both;
            } else if (x.profitSharing !== null) {
              type = PlotLineTypesEnum.SharingProfit;
              dashStyle = 'Solid';
            } else {
              type = PlotLineTypesEnum.UnitDecomposition;
              dashStyle = 'Dot';
            }
            return {
              id: `${type}-${idx}`,
              value: x.date,
              dashStyle: dashStyle,
              color: 'var(--disabledText)',
              width: x.unitDecomposition !== null ? 2 : 1,
              dataType: type,
              label: {
                useHTML: true,
                text: handlePlotLineLabel(x),
              },
            } as XAxisPlotLinesOptions;
          }),
      },
      yAxis: [
        {
          crosshair: chartCrosshair(theme),
          //min: boundry.min,
          //max: boundry.max,
          endOnTick: true,
          showLastLabel: true,
          showFirstLabel: true,
          labels: {
            formatter: function () {
              if (this.value)
                return thousondSeparator(this.value as number, { suffix: '' });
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
          resize: {
            enabled: true,
          },
          opposite: false,
        },
      ],
      tooltip: {
        useHTML: true,
        shadow: false,
        borderRadius: 0,
        borderColor: 'transparent',
        backgroundColor: 'transparent',
        borderWidth: 0,
        headerFormat: '',
        shared: true,
        formatter() {
          const pointData = data.find((x) => x.date === this.x);
          const isSeriesEnabled = (seriesIndex: number) => {
            return chartRef.current?.series[seriesIndex].visible ?? true;
          };
          let values: (TooltipItem & { isVisible: boolean })[] = [
            {
              name: series.issuedPrcie.name,
              value: thousondSeparator(pointData?.sellNavPerShare),
              color: series.issuedPrcie.color,
              isVisible: isSeriesEnabled(0),
            },
            {
              name: series.cancellationPrice.name,
              value: thousondSeparator(pointData?.purchaseNavPerShare),
              color: series.cancellationPrice.color,
              isVisible: isSeriesEnabled(1),
            },
            {
              name: series.finalPrice.name,
              value: thousondSeparator(pointData?.finalPrice),
              color: series.finalPrice.color,
              isVisible: isSeriesEnabled(2),
            },
            {
              name: series.statisticalPrice.name,
              value: thousondSeparator(pointData?.statisticalPrice),
              color: series.statisticalPrice.color,
              isVisible: isSeriesEnabled(3),
            },
            {
              name: series.sharingProfit.name,
              value: pointData?.profitSharing
                ? `${thousondSeparator(pointData?.profitSharing)} ${t(
                    'baseCurrency'
                  )}<br/>(${t('perUnit')})`
                : null,
              color: series.sharingProfit.color,
              divider: true,
              dir: 'rtl',
              isVisible: isSeriesEnabled(4),
            },
            {
              name: series.unitDecomposition.name,
              value: pointData?.unitDecomposition
                ? `${pointData?.unitDecomposition} &nbsp;<span>${t(
                    'to'
                  )}</span>&nbsp; 1`
                : null,
              color: series.unitDecomposition.color,
              divider: !pointData?.profitSharing,
              isVisible: isSeriesEnabled(5),
            },
          ];
          if (!isETF) values = values.filter((x, idx) => idx !== 2);
          return createTooltip(
            values.filter((c) => c.isVisible),
            theme,
            dateFormat('%Y/%m/%d', this.x as number)
          );
        },
      },
      plotOptions: {
        series: {
          //turboThreshold: 0,
          events: {
            legendItemClick: handlePlotLineLegend,
          },
        },
        line: {
          marker: {
            enabled: false,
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
                height: 450,
                marginTop: 120,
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
                itemMarginBottom: 10,
              },
            },
          },
        ],
      },
    });
    setTabInfo(tabKey, {
      chart,
      minDate: data[0]?.date,
      maxDate: data[data.length - 1]?.date,
    });
  }, [data]);
  return (
    <ChartContainer
      id={chartId}
      height={400}
      mobileHeight={450}
      loading={loading}
      noData={!loading && !data?.length}
    />
  );
};
export default PriceTernd;
