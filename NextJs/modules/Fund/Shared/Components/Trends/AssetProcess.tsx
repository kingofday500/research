import config from 'config';
import { apiMaskAddresses } from 'config/api/addresses';
import chartCrosshair from 'helpers/chartCrosshair';
import isNan from 'helpers/utils/isNan';
import { sortAsc } from 'helpers/utils/sort';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import {
  dateFormat,
  Point,
  StockChart,
  stockChart,
} from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import sharedContext from 'modules/Shared/Context';
import TrendsContext from 'modules/Shared/Context/Trends';
import useApi from 'modules/Shared/Hooks/useApi';
import { ChartRangeType } from 'modules/Shared/Models';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const AssetProcess = ({
  tabKey,
  nationalCode,
}: {
  tabKey: string;
  nationalCode: string;
}) => {
  const { t } = useTranslation();
  const chartId = useMemo(() => `${tabKey}-chart`, [tabKey]);
  const chartRef = useRef<StockChart | null>(null);
  //const [date, setdate] = useState<any>([null, null]);
  const [filteredData] = useState([]);
  const { filter, setFilter, setTabInfo } = useContext(TrendsContext);
  const { theme } = useContext(sharedContext);
  const [_, loading, res] = useApi<number[][]>({
    autoGetUrl: `${apiMaskAddresses.fundDetailsAssetComposition}?nationalCode=${
      nationalCode
    }`,
    cachingLifeTimeInSeconds: 600,
  });
  const data = useMemo(
    () =>
      res
        ?.map((x: any) => ({
          date: new Date(
            (parseInt(x[0].toString()) - 719162) * 24 * 3600 * 1000
          ).getTime(),
          bondPercent:
            x[1] !== null && x[1] !== '' ? parseFloat(x[1].toString()) : null,
          stockPercent:
            x[2] !== null && x[2] !== '' ? parseFloat(x[2].toString()) : null,
          cashAndDepositPercent:
            x[3] !== null && x[3] !== '' ? parseFloat(x[3].toString()) : null,
          otherAssetPercent:
            x[4] !== null && x[4] !== '' ? parseFloat(x[4].toString()) : null,
          ccdPercent:
            x[5] !== null && x[5] !== '' ? parseFloat(x[5].toString()) : null,
          fundUnitPercent:
            x[6] !== null && x[6] !== '' ? parseFloat(x[6].toString()) : null,
        }))
        .sort(sortAsc('date'))!,
    [res]
  );

  useEffect(() => {
    if (!loading && res && res.length) {
      const minDate = data[0]?.date;
      const maxDate = data[data.length - 1]?.date;
      const otherAssetPercentData = filteredData.length
        ? filteredData.map((x: any) => [x.date, x.otherAssetPercent])
        : data?.map((x: any) => [x.date, x.otherAssetPercent]);
      const cashAndDepositPercentData = filteredData.length
        ? filteredData.map((x: any) => [x.date, x.cashAndDepositPercent])
        : data?.map((x: any) => [x.date, x.cashAndDepositPercent]);
      const ccdPercentData = filteredData.length
        ? filteredData.map((x: any) => [x.date, x.ccdPercent])
        : data?.map((x: any) => [x.date, x.ccdPercent]);
      const bondPercentData = filteredData.length
        ? filteredData.map((x: any) => [x.date, x.bondPercent])
        : data?.map((x: any) => [x.date, x.bondPercent]);
      const stockPercentData = filteredData.length
        ? filteredData.map((x: any) => [x.date, x.stockPercent])
        : data?.map((x: any) => [x.date, x.stockPercent]);
      const fundUnitPercentData = filteredData.length
        ? filteredData.map((x: any) => [x.date, x.fundUnitPercent])
        : data?.map((x: any) => [x.date, x.fundUnitPercent]);
      const chart = stockChart({
        chart: {
          type: 'area',
          renderTo: chartId,
          backgroundColor: 'var(--bg)',
          style: {
            fontFamily: 'inherit',
          },
          height: 'auto',
          spacingTop: 20,
          // zooming: {
          //   mouseWheel: {
          //     enabled: false,
          //   },
          // },
        },
        title: {
          text: t('fundProcessOfAssetsCombination'),
          align: 'right',
          y: 53,
          style: {
            fontSize: '14px',
          },
        },
        legend: {
          enabled: true,
          align: 'left',
          verticalAlign: 'top',
          rtl: true,
          labelFormatter: function () {
            return `<span style="color:${
              (this as Point).name === 'سایر دارایی‌ها'
                ? '#787b86'
                : (this as Highcharts.Point).color
            }"> ${(this as Highcharts.Point).name} </span>`;
          },
          symbolRadius: 0,
          symbolWidth: 6,
          symbolHeight: 6,
          itemMarginBottom: 20,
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
                value: !isNan(p.y)
                  ? thousondSeparator(p.y ?? 0, { suffix: '%' })
                  : p.y,
                name: p.series.name,
              });
            }
            return createTooltip(
              items,
              theme,
              dateFormat('%Y/%m/%d', this.x as number)
            );
          },
        },
        yAxis: {
          crosshair: chartCrosshair(theme),
          opposite: false,
          tickColor: '#FFFFFF',
          gridLineColor: '#FFFFFF',
          gridLineWidth: 1,
          gridZIndex: 4,
          max: 100,
          tickInterval: 20,
          title: {
            text: '',
          },
          labels: {
            formatter() {
              return `${this.value}%`;
            },
            style: {
              fontSize: '13px',
            },
          },
        },
        xAxis: {
          type: 'datetime',
          crosshair: chartCrosshair(theme),
          min:
            filter.range === ChartRangeType.All
              ? minDate
              : filter.dates[0]?.getTime(),
          max:
            filter.range === ChartRangeType.All
              ? maxDate
              : filter.dates[1]?.getTime(),
          tickColor: 'transparent',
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
                if (x.min !== min || x.max !== max)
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
                    updateCharts: false,
                    updating: false,
                  };
              });
            },
          },
        },
        plotOptions: {
          series: {
            pointPlacement: 'on',
          },
          area: {
            stacking: 'normal',
            lineColor: '#666666',
            lineWidth: 1,
            pointStart: 0,
            marker: {
              enabled: false,
            },
          },
        },
        responsive: {
          rules: [
            {
              condition: {
                maxWidth: config.breakpoints.md,
              },
              chartOptions: {
                chart: {
                  spacingTop: 0,
                  marginTop: 100,
                },
                xAxis: {
                  events: {
                    afterSetExtremes: function () {
                      return;
                    },
                  },
                },
                // yAxis: {
                //     labels: {
                //         enabled: false
                //     }
                // },
                title: {
                  y: 30,
                  margin: 50,
                },
                legend: {
                  align: 'right',
                  alignColumns: false,
                  y: -10,
                  x: 0,
                  itemMarginBottom: 5,
                },
              },
            },
          ],
        },
        series: [
          {
            type: 'area',
            name: t('otherAssets'),
            color: '#E0E3EB',
            lineColor: '#E0E3EB',
            data: otherAssetPercentData,
            showInNavigator: true,
          },
          {
            name: t('productCertificate'),
            color: '#f7525f',
            type: 'area',
            lineColor: '#f7525f',
            data: ccdPercentData,
            showInNavigator: true,
          },
          {
            name: t('numberOfInvestmentUnits'),
            color: '#448aff',
            type: 'area',
            lineColor: '#448aff',
            data: fundUnitPercentData,
            showInNavigator: true,
          },
          {
            name: t('bonds'),
            color: '#ff9800',
            type: 'area',
            lineColor: '#ff9800',
            data: bondPercentData,
            showInNavigator: true,
          },
          {
            name: t('cashAndDeposit'),
            color: '#26c6da',
            type: 'area',
            lineColor: '#26c6da',
            data: cashAndDepositPercentData,
            showInNavigator: true,
          },
          {
            name: t('stocks'),
            color: '#9575cd',
            type: 'area',
            lineColor: '#9575cd',
            data: stockPercentData,
            showInNavigator: true,
          },
        ],
      });
      chartRef.current = chart;
      setTabInfo(tabKey, {
        chart,
        minDate,
        maxDate,
      });
    }
  }, [filteredData, loading]);

  return (
    <ChartContainer
      id={chartId}
      height={400}
      loading={loading}
      noData={!res || !res.length}
      mobileHeight={400}
    />
  );
};
export default AssetProcess;
