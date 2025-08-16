import config from 'config';
import { apiMaskAddresses } from 'config/api/addresses';
import chartCrosshair from 'helpers/chartCrosshair';
import createLegend from 'helpers/utils/createLegend';
import { convertFromUnixToDateTime, substractDate } from 'helpers/utils/date';
import ReactDOMServer from 'react-dom/server';

import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import {
  Point,
  SeriesOptionsType,
  StockChart,
  dateFormat,
  stockChart,
} from 'highcharts/highstock';
import context from 'modules/Fund/Compare/Context/CompareContext';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import RangeButtons from 'modules/Shared/Components/RangeButtons';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import { ChartBoundry, ChartRangeType } from 'modules/Shared/Models';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import FiltersContext from '../../Context/FiltersContext';
import useDateRanges from '../../Hooks/useDateRanges';
import useFormatForActivityDate from '../../Hooks/useFormatForActivityDate';
import { DateState } from '../../Models/ActivityStartFund';
import { CompareWithTimeline, KeyNumber } from '../../Models/index';
import ActivityStartDateTimeLine from '../ActivityStartDate';
import ChartWrapper from './ChartFilter';

const NetAssetValue = () => {
  const { theme } = useContext(sharedContext);
  const [dateState, setDateState] = useState<DateState>({
    date: [null, null],
    dateRange: [null, null],
  });
  const chartRef = useRef<StockChart | null>(null);
  const ctx = useContext(context);
  const formattedData = useRef<KeyNumber | null>(null);
  const formatDataForActivityDate = useFormatForActivityDate();
  const dateRange = useDateRanges(dateState);
  const [getFunds, loading, res] = useApi<CompareWithTimeline>({
    initLoading: true,
  });
  const { filter, setFilter } = useContext(FiltersContext);
  let min = filter.dates[0]?.getTime();
  let max = filter.dates[1]?.getTime();
  if (
    (chartRef.current && min !== chartRef.current?.xAxis[0].min) ||
    max !== chartRef.current?.xAxis[0].max
  ) {
    chartRef.current?.xAxis[0].setExtremes(min, max);
  }
  const noDataCondition = !Object.values(formattedData.current ?? {}).some(
    (x) => !!x.length
  );
  const dataFormatter = useCallback((): KeyNumber => {
    if (!res) return {};
    return Object.keys(res).reduce((acc, nc) => {
      if (!res[nc].data.length) return acc;
      return {
        ...acc,
        [nc]: res[nc].data.map((x) => {
          if (x[1]) return [convertFromUnixToDateTime(x[0]), x[1]];
          else return null;
        }),
      };
    }, {});
  }, [res]);
  const calcBoundry = useCallback(
    (from?: number, to?: number): ChartBoundry => {
      if (!formattedData.current) return { min: null, max: null };
      if (!res) return { min: null, max: null };
      let values: number[] = [];
      for (let nc in formattedData.current ?? {}) {
        values = values.concat(
          formattedData.current[nc]
            .filter(
              (c) =>
                c &&
                c[1] !== null &&
                (from ? c[0] > from : true) &&
                (to ? c[0] < to : true)
            )
            .map((x) => x[1])
        );
      }
      let min = Math.min(...values) - 5;
      let max = Math.max(...values) + 5;
      return { min, max };
    },
    [dateState.date]
  );
  useEffect(() => {
    if (!ctx?.fundsInfo.length) return;
    getFunds.get(
      `${apiMaskAddresses.fundCompareNetAssetValue}?${convertArrayToQueryString(ctx?.fundsInfo, 'nationalCode')}`
    );
  }, [ctx?.fundsInfo]);
  useEffect(() => {
    if (!res) return;
    let chartSeries: SeriesOptionsType[] = [];
    let minDate: number | null = null;
    let maxDate: number | null = null;
    let idx = -1;
    formattedData.current = dataFormatter();
    let range = calcBoundry();
    for (let fund of ctx?.fundsInfo ?? []) {
      idx++;
      let targetFund = formattedData.current?.[fund.nationalCode]?.filter(
        (c) => c !== null
      );
      let targetData: [number, number | null][] = targetFund?.map((x) => [
        x[0],
        x[1],
      ]);
      if (!targetFund) continue;
      if (targetFund.length) {
        minDate =
          minDate === null
            ? targetFund[0][0]
            : minDate < targetFund[0][0]
              ? minDate
              : targetFund[0][0];
        maxDate =
          maxDate === null
            ? targetFund[targetFund.length - 1][0]
            : maxDate < targetFund[targetFund.length - 1][0]
              ? targetFund[targetFund.length - 1][0]
              : maxDate;
      }
      chartSeries.push({
        name: ReactDOMServer.renderToString(
          <ManageNameFund fundData={fund} justShowFundSymbol />
        ),
        type: 'line',
        color: fund.color,
        data: targetData,
        showInNavigator: true,
        showInLegend: true,
        lineWidth: 2,
        custom: {
          nc: fund.nationalCode,
        },
        dataGrouping: {
          enabled: false,
        },
      });
    }
    chartRef.current = stockChart({
      chart: {
        renderTo: 'net-asset-value-chart',
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        // zooming: {
        //     mouseWheel: {
        //         enabled: false
        //     }
        // },
        // marginTop: 64,
        // width:"auto"
        // height: "100%",
      },
      legend: {
        enabled: true,
        align: 'left',
        verticalAlign: 'top',
        rtl: true,
        useHTML: true,
        symbolWidth: 0,
        symbolHeight: 0,
        symbolRadius: 0,
        x: 5,
        itemMarginBottom: 15,
        squareSymbol: false,
        labelFormatter: function () {
          return createLegend(
            this.name,
            (this as Point).color as string,
            'square'
          );
        },
      },
      rangeSelector: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      navigator: {
        enabled: true,
        maskFill: '#7cd4fd4d',

        series: {
          fillOpacity: 0,
          fillColor: 'transparent',
          opacity: 0.5,
        },
        xAxis: {
          labels: {
            enabled: true,
          },
        },
        handles: {
          borderColor: '#73819A',
        },
      },
      credits: {
        enabled: false,
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shared: true,
        shadow: false,
        borderRadius: 0,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          let items: any[] = [];
          for (let p of this.points ?? []) {
            items.push({
              // value: !isNan(p.y) ? (thousondSeparator(p.y ?? 0, { suffix: "%" })) : p.y,
              value: thousondSeparator(p.y, { suffix: '' }),
              suffix: '',
              name: p.series.name,
              color: p.color,
              redGreenMode: false,
            });
          }
          return createTooltip(
            items,
            theme,
            dateFormat('%Y/%m/%d', this.x as number),
            'space-item-tooltip',
            '12px',
            '1'
          );
        },
      },
      yAxis: {
        crosshair: chartCrosshair(theme),
        opposite: false,
        tickColor: '#FFFFFF',
        gridLineColor: 'var(--border)',
        gridLineWidth: 1,
        gridZIndex: 4,
        min: range.min,
        max: range.max,
        startOnTick: true,
        endOnTick: true,
        // tickInterval: 3,
        title: {
          text: '',
        },
        showLastLabel: true,
        showFirstLabel: true,
        labels: {
          formatter() {
            return `${formatNumber(parseFloat(this.value.toString()), { prefix: '' })}`;
          },
          style: {
            fontSize: '13px',
          },
        },
      },
      xAxis: {
        type: 'datetime',
        ordinal: false,
        crosshair: chartCrosshair(theme),
        lineColor: 'var(--border)',
        lineWidth: 2,
        min: dateState.date[0]?.getTime(),
        max: dateState.date[1]?.getTime(),
        labels: {
          style: {
            fontSize: '13px',
          },
        },
        tickColor: 'transparent',
        events: {
          afterSetExtremes: function (x) {
            formattedData.current = dataFormatter();
            let boundry = calcBoundry(x.min, x.max);
            chartRef.current?.yAxis?.[0].setExtremes(
              boundry.min ?? undefined,
              boundry.max ?? undefined
            );
            this.series.forEach((x) => {
              let dt = formattedData.current?.[x.userOptions.custom?.nc].filter(
                (c) => c !== null
              );
              if (dt) x.setData(dt);
            });
            setFilter((s) => {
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
                };
              else return s;
            });
          },
        },
      },
      plotOptions: {
        series: {
          pointPlacement: 'on',
          marker: {
            symbol: 'circle',
            radius: 4,
          },
        },
      },
      series: chartSeries,
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.lg,
            },
            chartOptions: {
              chart: {
                // height:400,
                height: "300px",
                spacingTop: 0,
              },
              legend: {
                // enabled: true,
                // align: "right",
                // verticalAlign: "top",
                // rtl: true,
                // useHTML: true,
                // symbolWidth: 0,
                // symbolHeight: 0,
                // symbolRadius: 0,
                // squareSymbol: false,
                // margin: 0,
                itemDistance: 5,
                //padding:0,
                // labelFormatter: function () {
                //     return createLegend(shortText(this.name ?? "", chartSeries.length > 3 ? 4 : 8), (chartSeries[this.index] as any).color as string, "square");
                // }
              },
            },
          },
        ],
      },
    });
    setDateState({
      ...dateState,
      date: [
        minDate ? new Date(minDate) : null,
        maxDate ? new Date(maxDate) : null,
      ],
      dateRange: [
        minDate ? new Date(minDate) : null,
        maxDate ? new Date(maxDate) : null,
      ],
    });
    setFilter({
      dates: [
        substractDate({
          offset: 1,
          type: 'year',
          startDate: maxDate ? new Date(maxDate) : null,
        }),
        maxDate ? new Date(maxDate) : null,
      ],
      range: ChartRangeType.OneYear,
    });
  }, [loading, ctx?.fundsInfo]);

  return (
    <div id="net-asset-value" className="vertical-scroll-bar tab-body">
      <div className="wrapper_chart_filter">
        <ChartWrapper
          min={dateState.dateRange[0]}
          max={dateState.dateRange[1]}
        />
        <ChartContainer
          id="net-asset-value-chart"
          loading={loading}
          height={'100%'}
          noData={noDataCondition}
        />
      </div>
      <div className="wrapper_bottom_details">
        <RangeButtons
          range={filter.range}
          onClick={dateRange.handleChangeRange}
          ranges={dateRange.newRanges}
        />
        <ActivityStartDateTimeLine items={formatDataForActivityDate(res!) ?? []} />
      </div>
    </div>
  );
};

export default NetAssetValue;
