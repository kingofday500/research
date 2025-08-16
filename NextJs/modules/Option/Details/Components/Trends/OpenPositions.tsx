import { conditionalColor } from 'helpers/utils/color';
import { thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { dateFormat, SeriesAreasplineOptions, StockChart } from 'highcharts';
import AreaSplineChart from 'modules/Shared/Components/Charts/AreaSplineChart';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from "public/styles/app/option/details/trend-option.module.scss";
import { useCallback, useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useOpenPositions from '../../Hooks/useOpenPositions';
interface IProps {
  tabKey: string;
  instrumentIsin: string;
}

const OpenPositions = ({ instrumentIsin, tabKey }: IProps) => {
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const { theme } = useContext(sharedContext);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);

  const { t } = useTranslation();
  const [loading, data] = useOpenPositions(instrumentIsin!);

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
        name: t('openInterest'),
        data: data?.map((item) => {
          return {
            x: item.date,
            y: item.value,
            percentage: item.percentage
          }
        }),
        // custom:{
        //   percentage:
        // },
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
      `
      <div style="display:flex;flex-direction:column;gap:0.625rem;direction:ltr;">
      <div style="font-size:.8125rem;display:flex;flex-direction:row-reverse; gap:4px;" class=${styles.wrapInMobile}>
      <span style="color:var(--turquise);">${t(
        'openInterest'
      )}</span> 
      <span>
       ${thousondSeparator(point?.y)}  <span style="display:inline-flex;color:${conditionalColor(point.percentage)}">(%${point.percentage})</span>
      </span>
       </div>
       <b style="font-size: .6875rem;opacity:0.5; text-align:left">${date}</b>
      </div>
      `,
      theme
    );
  };

  return (
    <AreaSplineChart
      chartId={chartId}
      series={series}
      tooltipFormatter={tooltipFormatter}
      colors={['var(--turquise)', '#26c6da1a', '#26C6DA00']}
      loading={loading}
      height={400}
      min={min}
      max={max}
      afterSetExtremes={afterSetExtremes}
      onChartReady={onChartReady}
    />
  );
};

export default OpenPositions;
