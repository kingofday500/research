import config from 'config';
import chartCrosshair from 'helpers/chartCrosshair';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, dateFormat, stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/shared/trend.charts.module.scss';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';
import useLeverageRatioTrend from '../../Hooks/useLeverageRatioTrend';
type TypeData = 'leverageRatio' | 'leverageRatioInStockWeight';

const LeverageRatioTrend = ({ tabKey,nationalCode }: { tabKey: string ,nationalCode:string}) => {
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const chartRef = useRef<StockChart | null>(null);
  const [valueSelect, setValueSelect] = useState<TypeData>(
    'leverageRatioInStockWeight'
  );
  const [loading, data] = useLeverageRatioTrend(nationalCode);
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  // const ctx = useContext(Context);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const nameValueSelect =
    valueSelect === 'leverageRatioInStockWeight'
      ? `${t('leverageFactor')} X ${t('stockWeight')}`
      : t('leverageFactor');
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
        //height: 330,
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
      },
      tooltip: {
        enabled: true,
        //crosshair: true,
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          const data: any = this.points?.[0];
          if (!data) return '';
          let date = dateFormat(
            '%Y/%m/%d',
            parseFloat(data.x?.toString() ?? '0')
          );
          return chartTooltipWrapper(
            `<div style="font-size:.8125rem;display:flex;flex-direction: row-reverse;gap:4px"><span style="color:var(--border);">:${nameValueSelect}</span> ${thousondSeparator(data?.y)}</div>
          <span style="font-size:.8125rem" class="date">${date}</span>`,
            theme
          );
        },
      },
      title: {
        text: t('leverageFactor'),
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
        enabled: false,
      },
      xAxis: {
        type: 'datetime',
        crosshair: chartCrosshair(theme),
        lineWidth: 1, // STEP TWO
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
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
          name: nameValueSelect,
          data: data.map((x) => [x.date, x[valueSelect]]),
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
                y: 0,
                align: 'left',
                itemMarginTop: 10,
              },
            },
          },
        ],
      },
    });
    chartRef.current = chart;
    setTabInfo(tabKey, {
      chart,
      minDate: data[0].date,
      maxDate: data[data.length - 1].date,
    });
  }, [data]);

  useEffect(() => {
    if (chartRef.current && data) {
      const chart = chartRef.current;
      chart.series?.[0].setData(
        data.map((x) => [x.date, x[valueSelect]]),
        true
      );
      chart.tooltip.update({
        formatter: function () {
          const data: any = this.points?.[0];
          if (!data) return '';
          let date = dateFormat(
            '%Y/%m/%d',
            parseFloat(data.x?.toString() ?? '0')
          );
          return chartTooltipWrapper(
            `<div style="font-size:.8125rem;display:flex;flex-direction: row-reverse;gap:4px"><span style="color:var(--purple);">:${nameValueSelect}</span> ${thousondSeparator(data?.y)}</div>
          <span style="font-size:.8125rem" class="date">${date}</span>`,
            theme
          );
        },
      });
    }
  }, [valueSelect]);
  return (
    <div>
      <div className={styles.title}>
        <div className="hx select-hx">
          <div className="type">
            <Select
              value={valueSelect}
              onChange={(v) => setValueSelect(v as TypeData)}
            >
              <Select.Option value="leverageRatioInStockWeight">{`${t('leverageFactor')} X ${t('stockWeight')}`}</Select.Option>
              <Select.Option value="leverageRatio">
                {t('leverageFactor')}
              </Select.Option>
            </Select>
          </div>
          {/* <span>توضیح مورد انتخاب شده</span> */}
        </div>
        <CustomLegends
          legends={[
            {
              seriesIndex: 0,
              color: 'var(--purple)',
              name: nameValueSelect,
              key:
                valueSelect === 'leverageRatio'
                  ? 'leverageRatio'
                  : 'leverageRatioInStockWeight',
              symbolType: 'square',
              // onClick: (idx) => setToggle((s) => ({ ...s, positive: !s.positive })),
            },
          ]}
        />
      </div>
      <ChartContainer
        id={chartId}
        height={368}
        loading={loading}
        noData={!loading && !data?.length}
      />
    </div>
  );
};
export default LeverageRatioTrend;
