import { toPersianDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart } from 'highcharts/highstock';
import { TGlobalPricesItem, THistorical } from 'modules/Home2/Models';
import LineChartByBackGroundStatus from 'modules/Shared/Components/Charts/LineChartByBackGroundStatus';
import sharedContext from 'modules/Shared/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const GlobalPriceChart = ({
  data,
  loading,
  min,
  max,
  height = '100%',
  baseCurrency,
  baseData,
  compareHistoricalData,
  compareOptions,
  compareValue,
  onChartReady,
}: {
  data: THistorical | null;
  compareHistoricalData: THistorical | null;
  compareOptions: TGlobalPricesItem[];
  compareValue: any;
  loading: boolean;
  min?: number;
  max?: number;
  height?: string | number;
  baseCurrency: string | undefined;
  baseData: TGlobalPricesItem | undefined;
  onChartReady?: (chart: StockChart) => void;
}) => {
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);

  const series = [
    {
      type: 'spline',
      name: baseData?.name || '',
      color: 'var(--bg)',
      data: data?.map((x) => [new Date(x.key).getTime(), x.value]) ?? [],
      marker: {
        symbol: `url(${decodeURIComponent(baseData?.icon ?? '')})`,
        width: 50,
        height: 50,
      },
      showInNavigator: true,
      dataGrouping: { enabled: false },
    },
    ...(compareHistoricalData
      ? [
        {
          id: 'compare-series',
          type: 'spline',
          name:
            compareOptions.find((c) => c.code === compareValue)?.name || '',
          color: 'var(--orange)',
          data: compareHistoricalData.map((item: any) => [
            new Date(item.key).getTime(),
            item.value,
          ]),
          marker: {
            symbol: `url(${decodeURIComponent(
              compareOptions.find((c) => c.code === compareValue)?.icon ?? ''
            )})`,
            width: 50,
            height: 50,
          },
          showInNavigator: true,
          dataGrouping: { enabled: false },
        },
      ]
      : []),
  ];

  return (
    <LineChartByBackGroundStatus
      containerId="global-prices-chart"
      series={series}
      loading={loading}
      noData={!loading && (!data || !data.length)}
      height={height}
      min={min}
      max={max}
      tooltipFormatter={(points) => {
        let firstSeries = 0;
        let secondSeries = 0;
        if (points && points.length > 0) {
          const tooltipContents = points.map((point: any, idx: number) => {
            const seriesIndex = point.series.index;
            const seriesColor = seriesIndex === 0 ? 'var(--text)' : 'var(--orange)';

            firstSeries = points[0]?.point?.plotY ?? 0
            secondSeries = points[1]?.point?.plotY ?? 0
            console.log(Math.max(firstSeries, secondSeries) - Math.min(firstSeries, secondSeries))
            const tooltipContent = `<div>
              <div style="direction:rtl;color:${seriesColor};font-size:.8125rem;line-height:21px;font-weight:bold">
                ${thousondSeparator(point.y, {
              suffix: t("baseCurrency"),
            })}
              </div>
              <div style="font-size:.6875rem;opacity:.5">${toPersianDate(
              new Date(point.x)
            )}</div>
            </div>`;

            return chartTooltipWrapper(tooltipContent, theme, "", firstSeries > secondSeries ? idx === 0 ? "order:1" : "order:0" : "");
          });
          const gapSeries = (Math.max(firstSeries, secondSeries) - Math.min(firstSeries, secondSeries)) > 300 ? 200 : (Math.max(firstSeries, secondSeries) - Math.min(firstSeries, secondSeries))
          return `<div style="display:flex;flex-direction:column;gap:${gapSeries}px">
          ${tooltipContents.join('')}
          </div>`;
        }
        return '';
      }}
      // extraChartOptions={{
      //   tooltip: {
      //     shared: false,
      //   },
      // }}
      onChartReady={onChartReady}
    />
  );
};

export default GlobalPriceChart;
