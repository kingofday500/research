import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { dateFormat, SeriesAreasplineOptions, StockChart } from 'highcharts';
import AreaSplineChart from 'modules/Shared/Components/Charts/AreaSplineChart';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import { useCallback, useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useNetAssetValue from '../../Hooks/useNetAssetValue';

interface INetAssetValueProps {
  tabKey: string;
  nationalCode: string;
}

const NetAssetValue = ({ tabKey, nationalCode }: INetAssetValueProps) => {
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const [loading, data] = useNetAssetValue(nationalCode);

  const minDate = data?.[0]?.date;
  const maxDate = data?.[data?.length - 1]?.date;

  const min =
    filter.range === ChartRangeType.All ? minDate : filter.dates[0]?.getTime();
  const max =
    filter.range === ChartRangeType.All ? maxDate : filter.dates[1]?.getTime();

  const afterSetExtremes = useCallback(
    (x: any) => {
      setFilter((s) => {
        if (s.updating)
          return {
            ...s,
            updating: false,
          };
        const min = s.dates[0]?.getTime();
        const max = s.dates[1]?.getTime();
        if (
          (min && Math.abs(min - x.min) > 3600000) ||
          (max && Math.abs(max - x.max) > 3600000)
        )
          return {
            range: null,
            dates: [
              x.min ? new Date(x.min) : null,
              x.max ? new Date(x.max) : null,
            ],
            updating: false,
            updateCharts: false,
          };
        else
          return {
            ...s,
            updating: false,
            updateCharts: false,
          };
      });
    },
    [setFilter]
  );

  const onChartReady = useCallback(
    (chart: StockChart) => {
      setTabInfo(tabKey, {
        chart,
        minDate: minDate!,
        maxDate: maxDate!,
      });
    },
    [tabKey, setTabInfo, minDate, maxDate]
  );

  const series = useMemo<SeriesAreasplineOptions[]>(
    () => [
      {
        type: 'areaspline',
        name: t('netAssetValue'),
        data: data?.map((x) => [x.date, x.value]) || [],
        marker: { radius: 2 },
      },
    ],
    [data, t]
  );

  const tooltipFormatter = (
    tolltipCtx: Highcharts.TooltipFormatterContextObject
  ) => {
    const point: any = tolltipCtx.points?.[0];
    if (!point) return '';
    const date = dateFormat('%Y/%m/%d', parseFloat(point.x?.toString() ?? '0'));
    return chartTooltipWrapper(
      `<div style="font-size:.8125rem;display:inline-flex;"> ${formatNumber(point?.y, { prefix: '' })} :<span style="color:var(--purple);">
      ${t('netAssetValue')}</span></div>
      <span style="font-size:.8125rem" class="date">${date}</span>`,
      theme
    );
  };

  return (
    <AreaSplineChart
      chartId={chartId}
      series={series}
      tooltipFormatter={tooltipFormatter}
      colors={['var(--purple)', '#9575cd0f', '#9575CD00']}
      loading={loading}
      height={400}
      min={min}
      max={max}
      afterSetExtremes={afterSetExtremes}
      onChartReady={onChartReady}
    />
  );
};

export default NetAssetValue;
