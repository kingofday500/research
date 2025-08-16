import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { formatNumber } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import {
  SeriesOptionsType,
  StockChart,
  dateFormat,
  stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import sharedContext from 'modules/Shared/Context';
import useManageQueryParams from 'modules/Shared/Hooks/useManageQueryParams';
import { TCombinationColumnLineChart } from 'modules/Shared/Models/Chart';
import styles from 'public/styles/app/shared/charts/combination-column-line-chart.module.scss';
import { useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const CombinationColumnLineChart = ({
  data,
  loading,
  afterSetExtremes,
  min,
  max,
  height = '100%',
  chartId,
  onChartReady,
}: {
  data: TCombinationColumnLineChart | null;
  loading: boolean;
  afterSetExtremes?: (x: any) => void;
  min?: number;
  max?: number;
  height?: string | number;
  chartId: string;
  onChartReady?: (chart: StockChart) => void;
}) => {
  const chartRef = useRef<StockChart | null>(null);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const { query, addQueryParams, deleteQueryParams } = useManageQueryParams();
  const [toggleLegends, setToggleLegends] = useState({
    columnValue: true,
    lineValue: false,
  });

  if (
    (chartRef.current && min !== chartRef.current?.xAxis[0].min) ||
    max !== chartRef.current?.xAxis[0].max
  ) {
    chartRef.current?.xAxis[0].setExtremes(min, max);
  }
  const setChart = () => {
    if (loading || !data) return;
    const chart = stockChart({
      chart: {
        renderTo: chartId,
        backgroundColor: 'var(--bg)',
        marginTop: 16,
        plotShadow: false,
        spacingLeft: 5,
        spacingRight: 5,
        spacingBottom: 4,
        spacingTop: 10,
        style: {
          fontFamily: 'inherit',
        },
      },
      navigator: {
        enabled: true,
        maskFill: 'rgba(37, 150, 190,0.3)',
        series: {
          fillOpacity: 0,
          fillColor: 'transparent',
          opacity: 0.5,
        },
        xAxis: {
          startOnTick: false,
          endOnTick: false,
          labels: {
            enabled: false,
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
        text: '',
      },
      credits: {
        enabled: false,
      },
      legend: {
        enabled: false,
      },
      xAxis: {
        type: 'datetime',
        crosshair: chartCrosshair(theme),
        min: min,
        max: max,
        tickColor: 'var(--border)',
        lineColor: 'var(--border)',
        showFirstLabel: false,
        showLastLabel: false,
        startOnTick: false,
        endOnTick: false,
        labels: {
          align: 'left',
          style: {
            fontSize: '13px',
          },
        },
        events: {
          afterSetExtremes,
        },
      },

      yAxis: [
        {
          crosshair: chartCrosshair(theme),
          showLastLabel: true,
          opposite: false,
          labels: {
            formatter: function () {
              return formatNumber(this.value as number, {
                prefix: '',
                decimalLength: 0,
              });
            },
            style: {
              color: '#666',
              fontSize: '13px',
            },
            y: 4,
          },
          title: {
            text: '',
            style: {
              color: '#666',
            },
          },
          resize: {
            enabled: true,
          },
          gridLineWidth: 1,
          gridLineDashStyle: 'LongDash',
        },
        {
          crosshair: chartCrosshair(theme),
          showLastLabel: true,
          opposite: true,
          labels: {
            allowOverlap: false,
            formatter: function () {
              return formatNumber(this.value as number, {
                prefix: '',
                decimalLength: 0,
              });
            },
            style: {
              color: '#666',
              fontSize: '13px',
            },
          },
          title: {
            text: '',
            style: {
              color: '#666',
            },
          },
          resize: {
            enabled: true,
          },
          gridLineWidth: 1,
          gridLineDashStyle: 'LongDash',
        },
      ],
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        borderRadius: 0,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter() {
          const totalV: any = this.points?.[0].point;
          const userOptionsV = this.points?.[0]?.series
            ?.userOptions as SeriesOptionsType & { color: string };
          if (!totalV) return '';
          let totalVtooltip = `
            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;font-size:.8125rem">
            <span style="display:inline-flex;gap:0.25rem;"> <span>${formatNumber(
              totalV.y,
              {
                prefix: '',
                decimalLength: 0,
              }
            )}</span><span style="color:${userOptionsV.color}"> ${t(
              `${userOptionsV.name}`
            )}</span></span>

            </div>
            `;
          return chartTooltipWrapper(
            `
            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;">
            <div style="display:flex;gap:0.625rem;">
            ${totalVtooltip}
            </div>
            <b style="font-size: .6875rem;opacity:0.5;">${dateFormat(
              '%Y/%m/%d',
              totalV.originalDate as number
            )}</b>
            </div>
            `,
            theme
          );
        },
      },
      plotOptions: {
        series: {
          pointPlacement: 'on',
        },

        column: {
          maxPointWidth: 20,
        },
      },
      series: [
        {
          name: t('tradesValue'),
          type: 'column',
          color: 'var(--purple)',
          dataGrouping: { enabled: false },
          data: data?.map((x) => ({
            originalDate: x.date,
            x: new Date(x.date).getTime(),
            y: x.totalValue,
          })),
          yAxis: 0,
          turboThreshold: 1000000,
          showInNavigator: true,
          visible: toggleLegends.columnValue,
        },
        {
          name: t('tradesCount'),
          type: 'line',
          color: 'var(--turquise)',
          // dataGrouping: { enabled: true },
          data: data?.map((x) => ({
            originalDate: x.date,
            x: new Date(x.date).getTime(),
            y: x.totalCount,
          })),
          yAxis: 1,
          visible: toggleLegends.lineValue,
          turboThreshold: 1000000,
          showInNavigator: true,
          marker: {
            enabled: true,
            radius: 4,
          },
        },
      ],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.md,
            },
            chartOptions: {
              // navigator: {
              //   enabled: false,
              // },
              chart: {
                scrollablePlotArea: {
                  minWidth: config.breakpoints.xl,
                  scrollPositionX: 0,
                },
              },
              plotOptions: {
                column: {
                  pointPadding: 0.3,
                  groupPadding: 0.2,
                },
              },
            },
          },
        ],
      },
    });
    onChartReady?.(chart);
    chartRef.current = chart;
  };
  useEffect(() => {
    if (query.tradeValueLineSeries) {
      setToggleLegends((prev) => ({
        ...prev,
        lineValue: true,
      }));
    }
  }, []);
  useEffect(() => {
    if (loading) return;
    setChart();
  }, [data, toggleLegends]);

  useEffect(() => {
    if (chartRef.current) {
      const chart = chartRef.current;
      chart.tooltip.update({
        formatter() {
          const totalV: any = this.points?.[0].point;
          const totalC: any = this.points?.[1]?.y;
          const userOptionsV = this.points?.[0]?.series
            ?.userOptions as SeriesOptionsType & { color: string };
          const userOptionsC = this.points?.[1]?.series
            ?.userOptions as SeriesOptionsType & { color: string };
          let totalVtooltip = `
            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;font-size:.8125rem">
            <span style="display:inline-flex;gap:0.25rem;"> <span>${formatNumber(
              totalV.y,
              {
                prefix: '',
                decimalLength: 0,
              }
            )}</span>  <span style="color:${userOptionsV.color}"> ${t(
              `${userOptionsV.name}`
            )}</span></span>

            </div>
            `;

          let totalCtooltip = `
            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;font-size:.8125rem">
            <span  style="display:inline-flex;gap:0.25rem;"><span> </span>  <span>${formatNumber(
              totalC,
              {
                prefix: '',
                decimalLength: 0,
              }
            )} </span>  <span style="color:${userOptionsC?.color}"> ${t(
              `${userOptionsC?.name}`
            )}</span> </span>
            </div>
            `;
          return chartTooltipWrapper(
            `
            <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;">
            <div style="display:flex;gap:0.625rem;">
            ${totalVtooltip}
            </div>
            ${
              totalC
                ? ` <div style="display:flex;gap:0.625rem;">${totalCtooltip}</div>`
                : ``
            }
            <b style="font-size: .6875rem;opacity:0.5;">${dateFormat(
              '%Y/%m/%d',
              totalV.originalDate as number
            )}</b>
            </div>
            `,
            theme
          );
        },
      });
      chart.series[1].update({
        visible: toggleLegends.lineValue,
        type: 'line',
      });
      chart.redraw();
    }
    if (toggleLegends.lineValue) {
      addQueryParams({ tradeValueLineSeries: 'true' });
    } else {
      deleteQueryParams(['tradeValueLineSeries']);
    }
  }, [toggleLegends]);
  return (
    <div
      id="combination_column_lineChart"
      className={styles['combination_column']}
    >
      <div className={styles['legends']}>
        <CustomLegends
          chart={chartRef.current}
          legends={[
            {
              seriesIndex: 0,
              key: 'tradesValue',
              symbolType: 'check',
              color: 'var(--purple)',
              name: t('tradesValue'),
              checked: toggleLegends.columnValue,
              onClick: (idx: number) => {
                chartRef.current?.series[idx].setVisible(
                  !chartRef.current?.series[idx].visible
                );
                setToggleLegends((prev) => ({
                  ...prev,
                  columnValue: !prev.columnValue,
                }));
              },
            },
            {
              seriesIndex: 1,
              key: 'tradesCount',
              symbolType: 'check',
              color: 'var(--turquise)',
              name: t('tradesCount'),
              checked: toggleLegends.lineValue,
              onClick: (idx: number) => {
                chartRef.current?.series[idx].setVisible(
                  !chartRef.current?.series[idx].visible
                );
                setToggleLegends((prev) => ({
                  ...prev,
                  lineValue: !prev.lineValue,
                }));
              },
            },
          ]}
        />
      </div>
      <ChartContainer
        id={chartId}
        height={height}
        loading={loading}
        noData={!loading && !data?.length}
      />
    </div>
  );
};
export default CombinationColumnLineChart;
