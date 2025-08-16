import config from 'config';
import { substractDate } from 'helpers/utils/date';

import chartCrosshair from 'helpers/chartCrosshair';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, dateFormat, stockChart } from 'highcharts/highstock';
import FiltersContext from 'modules/Fund/Compare/Context/FiltersContext';
import { KeyNumber } from 'modules/Fund/Compare/Models';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import sharedContext from 'modules/Shared/Context';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/compare/combine-column-chart.module.scss';
import { MutableRefObject, useContext, useEffect, useRef } from 'react';
import { DateState } from '../Models/ActivityStartFund';
import ChartWrapper from './Content/ChartFilter';
type Props = {
  chartTargetId?: string;
  loading: boolean;
  series: any[];
  formattedData?: MutableRefObject<KeyNumber | null>;
  disableDateRange?: boolean;
  date: DateState;
  customAfterSetExtremes?: (e: any) => void;
  showInPercent?: boolean;
};

const CombineColumnChart = ({
  chartTargetId,
  series,
  date,
  loading,
  formattedData,
  disableDateRange,
  customAfterSetExtremes,
  showInPercent = true,
}: Props) => {
  const manipulateSeries = series.map((item, index) => ({
    ...item,
    yAxis: index,
  }));
  const chartRef = useRef<StockChart | null>(null);
  const { theme } = useContext(sharedContext);
  const { filter, setFilter } = useContext(FiltersContext);
  let min = filter.dates[0]?.getTime();
  let max = filter.dates[1]?.getTime();
  if (
    (chartRef.current && min !== chartRef.current?.xAxis[0].min) ||
    max !== chartRef.current?.xAxis[0].max
  ) {
    chartRef.current?.xAxis[0].setExtremes(min, max);
  }
  useEffect(() => {
    if (!manipulateSeries) return;
    // let crosshair: SVGElement;
    const seriesCount = manipulateSeries.length;
    // const dynamicSeriesHeight =
    //   seriesCount !== 1 ? (seriesCount > 3 ? 160 : 180) : 280;
    const chartHeight = seriesCount * (165 - (seriesCount - 1) * 4);

    chartRef.current = stockChart({
      chart: {
        renderTo: chartTargetId ?? 'combined-columns',
        backgroundColor: 'var(--bg)',
        height: chartHeight + 165,
        spacingLeft: 0,
        style: {
          fontFamily: 'inherit',
        },
      },
      rangeSelector: {
        enabled: false,
      },
      plotOptions: {
        column: {
          zones: [
            {
              value: 0,
              color: 'var(--red)',
            },
            {
              value: 100,
              color: 'var(--green)',
            },
          ],
        },
        areaspline: {
          marker: {
            radius: 2,
          },
          lineWidth: 1,
          states: {
            hover: {
              lineWidth: 1,
            },
          },
          threshold: null,
        },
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
      tooltip: {
        enabled: true,
        backgroundColor: 'transparent',
        useHTML: true,
        shared: true,
        split: true,
        shadow: false,
        borderRadius: 0,
        borderWidth: 0,
        formatter: function () {
          const finallyPoint = manipulateSeries.map((item) => {
            if (
              this.points?.some((point) => point?.series?.color === item.color)
            )
              return {
                ...item,
                ...this.points.find(
                  (point) =>
                    point?.series?.userOptions.custom?.nc === item.custom.nc
                ),
              };
            return item;
          });
          const listTooltipElement = finallyPoint.map((item, idx) => {
            if (item.point) {
              return chartTooltipWrapper(
                `<span style="display:inline-flex;justify-content:center;gap:8px;direction:ltr">
                ${`<div style='display:flex;gap:.1875rem'>${showInPercent ? thousondSeparator(item?.y, { suffix: '%' }) : formatNumber(item?.y, { prefix: '' })}</div>`}
                 ${item?.name}
                 </span>`,
                theme,
                '',
                'text-align:center'
              );
            } else {
              return `<span style="padding:10px"> </span>`;
            }
          });
          const result = `
          <div style="font-size:.8125rem">
          <div style="display:flex;flex-direction:column;gap:${114}px">
          ${listTooltipElement.map((element) => element).join('')}
          </div>
          ${chartTooltipWrapper(
            dateFormat('%Y/%m/%d', this.x as number),
            theme,
            '',
            `text-align:center;transform:translateY(${(manipulateSeries.length > 4 ? 14 : 30) * manipulateSeries.length}px)`
          )}
          </div>
          `;
          return result;
        },
      },
      xAxis: {
        crosshair: chartCrosshair(theme),
        type: 'datetime',
        className: 'xAxisCombine',
        ordinal: false,
        lineColor: 'var(--border)',
        lineWidth: 2,
        min: date?.date[0]?.getTime(),
        max: date?.date[1]?.getTime(),
        tickColor: 'transparent',
        events: {
          afterSetExtremes: !!customAfterSetExtremes
            ? customAfterSetExtremes
            : function (x) {
                setFilter((s) => {
                  let min = s.dates?.[0]?.getTime();
                  let max = s.dates?.[1]?.getTime();
                  if (x.min !== min || x.max !== max)
                    return {
                      range: null,
                      dates: [
                        x.min ? new Date(x.min) : null,
                        x.max ? new Date(x.max) : null,
                      ],
                    };
                  else return s;
                });
              },
        },
        labels: {
          style: {
            fontSize: '13px',
          },
        },
      },
      yAxis: manipulateSeries.map((item, inx) => {
        return {
          crosshair: chartCrosshair(theme),
          height: chartHeight / seriesCount - 20,
          top: inx * (chartHeight / seriesCount) + 12,
          lineWidth: 2,
          lineColor: item.custom.color,
          offset: 0,
          labels: {
            // y: 9,
            allowOverlap: false,
            formatter: function () {
              if (this.value !== null) {
                if (this.value === 0) {
                  return '0';
                }
                if (this.value !== null) {
                  return showInPercent
                    ? thousondSeparator(this.value as number, {
                        suffix: '%',
                      })
                    : `<div style="display:flex;gap:.1875rem">${formatNumber(
                        this.value as number,
                        {
                          prefix: '',
                        }
                      )}</div>`;
                } else return '';
              } else return '';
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
          opposite: false,
          gridLineWidth: 0,
          showFirstLabel: true,
          showLastLabel: true,
          plotLines: [
            {
              value: 0,
              color: 'var(--border)',
              width: 1,
              dashStyle: 'Solid',
              zIndex: 3,
            },
          ],
        };
      }),
      series: manipulateSeries,
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.lg,
            },
            chartOptions: {
              chart: {
                animation: false,
              },
            },
          },
        ],
      },
    });
  }, [series, formattedData]);
  useEffect(() => {
    if (date.dateRange.every((c) => c === null)) return;
    setFilter({
      dates: [
        substractDate({ offset: 1, type: 'year', startDate: date.date[1] }),
        date.date[1],
      ],
      range: ChartRangeType.OneYear,
    });
  }, [date.dateRange]);
  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.header}  ${disableDateRange ? styles.headerJustifyEnd : styles.headerJustifyBetween}`}
      >
        {disableDateRange ? null : (
          <ChartWrapper min={date.dateRange[0]} max={date.dateRange[1]} />
        )}
        <CustomLegends
          chart={chartRef.current}
          labelDirection="rtl"
          legends={manipulateSeries.map((item, index) => {
            return {
              seriesIndex: 0,
              color: item.custom.color,
              name: <span dangerouslySetInnerHTML={{ __html: item.name }} />,
              key: item.name,
              symbolType: 'square',
            };
          })}
        />
      </div>
      <ChartContainer
        noData={!series || series.length === 0}
        loading={loading}
        id={chartTargetId ?? 'combined-columns'}
        height={'100%'}
      />
    </div>
  );
};

export default CombineColumnChart;
