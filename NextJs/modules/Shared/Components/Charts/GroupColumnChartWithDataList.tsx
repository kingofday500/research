import config from 'config';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { StockChart, stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends from 'modules/Shared/Components/CustomLegends';
import DataListWithCheckbox from 'modules/Shared/Components/DataListWithCheckbox';
import sharedContext from 'modules/Shared/Context';
import styles from 'public/styles/app/shared/group-column-chart.module.scss';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
interface ICheckboxStates {
  [key: string]: boolean;
}
export type TChartSeries = (Highcharts.SeriesOptionsType & { color: string })[];
const CHARTWIDTH = 750;

const GroupColumnChartWithDataList = ({
  chartSeries,
  loading,
  id,
}: {
  chartSeries: TChartSeries;
  loading: boolean;
  id: string;
}) => {
  const chartRef = useRef<StockChart | null>(null);

  const initialCheckboxStates = chartSeries.reduce(
    (acc, c) => ({ ...acc, [c.id!]: true }),
    {}
  );
  const [checkboxStates, setCheckboxStates] = useState<ICheckboxStates>(
    initialCheckboxStates
  );
  const sharedCtx = useContext(sharedContext);
  const toggleCheckbox = useCallback(
    (checkboxType: keyof typeof checkboxStates) => {
      setCheckboxStates((prevState) => ({
        ...prevState,
        [checkboxType]: !prevState[checkboxType],
      }));
    },
    []
  );

  useEffect(() => {
    chartRef.current = stockChart({
      chart: {
        type: 'column',
        renderTo: id,
        backgroundColor: 'var(--bg)',
        marginRight: 0,
        spacingBottom: 0,
        spacingTop: 0,
        spacingLeft: 0,

        style: {
          fontFamily: 'inherit',
        },
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
        events: {
          load: function (this: any) {
            let chart = this;
            chartSeries.forEach((elem, i) => {
              let checkbox = document.getElementById(elem.custom?.checkBoxId);
              if (checkbox) {
                checkbox.onchange = function (e: any) {
                  e.target.checked
                    ? chart.series[i].show()
                    : chart.series[i].hide();
                };
              }
            });
            this.series.forEach((element: any, idx: number) => {
              let index = element.index;
              let crosshair = chart.xAxis[0].crosshair;
              crosshair.width = index === 0 ? 1 : 2;
              chart.xAxis[0].update({
                crosshair: crosshair,
              });
            });
            this.axes[0].crosshair.width =
              this.series.length === 1
                ? 120
                : this.series.length * (detectingIsMobile() ? 15 : 50);
          },
        },
      },
      title: {
        text: '',
      },
      credits: {
        enabled: false,
      },
      rangeSelector: {
        enabled: false,
      },
      xAxis: {
        minPadding: 0.06,
        crosshair: {
          // width: 10,
          color: 'var(--hover)',
        },
        lineColor: 'var(--border)',
        labels: {
          enabled: false,
        },
        tickColor: 'transparent',
      },
      yAxis: {
        // max: calcBoundry().max,
        // min: calcBoundry().min,
        gridLineColor: 'var(--border)',
        gridLineDashStyle: 'LongDash',
        title: {
          text: '',
        },

        opposite: false,
        labels: {
          // x: -100,
          formatter() {
            const value = this.value as number;
            return value > 100
              ? '+100%'
              : `${value > 0 ? '+' : ''}${thousondSeparator(value)}%`;
          },
          style: {
            fontSize: '13px',
          },
        },
      },
      tooltip: {
        shared: true,
        useHTML: true,
        shadow: false,
        backgroundColor: 'transparent',
        borderWidth: 0,
        positioner(labelWidth, labelHeight, point: any) {
          return {
            x: this.chart.plotLeft + point.plotX - labelWidth / 2,
            y: 0,
          };
        },
        formatter() {
          const idx = this.points?.[0].point.index ?? 0;
          let html = '';
          chartSeries.forEach((element) => {
            const hoveredSeries = chartRef.current?.series.find(
              (item) => item.userOptions?.id === element.id
            );
            html += hoveredSeries?.visible
              ? `<div style="color:${element.color};font-size:.8125rem;display:flex;
              gap:1rem;flex-direction:row-reverse;justify-content:space-between;" id="item-tooltip">
              <div>${element.name}</div>
                  ${this.y ? (element.custom?.data[idx]?.value! > 0 ? '+' : '') : ''}${thousondSeparator(element.custom?.data[idx]?.value ?? 0)}%
                 </div>`
              : '';
          });
          return chartTooltipWrapper(html, sharedCtx.theme);
        },
      },
      plotOptions: {
        column: {
          pointPadding: 0.3,
          // pointWidth: 20,
          // groupPadding: 0.25,
          borderWidth: 0,
          borderRadius: 2,
          events: {
            legendItemClick: function (e) {
              e.preventDefault();
            },
          },
        },
      },
      navigator: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      legend: {
        enabled: false,
        rtl: true,
        align: 'left',
        verticalAlign: 'top',
        symbolWidth: 6,
        symbolHeight: 6,
        symbolRadius: 0,
        itemMarginBottom: 30,
        itemStyle: {
          cursor: 'default',
          fontSize: '13px',
        },
        labelFormatter: function () {
          return `<span style="color:${this.color}">${this.name}</span>`;
        },
      },
      series: chartSeries as Highcharts.SeriesOptionsType[],
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: config.breakpoints.md,
            },
            chartOptions: {
              xAxis: {
                minPadding: 0.12,
              },
              yAxis: {
                labels: {
                  // x: -100,
                  // style : {
                  //   width:1202
                  // }
                },
              },
              chart: {
                height: 250,
                width: CHARTWIDTH,
                marginTop: 30,
                // spacingLeft: 60,
                // scrollablePlotArea: {
                //   minWidth: 20,
                // },
                // events: {
                //   load: function (this: any) {
                //     let chart = this;
                //     chartSeries.forEach((elem, i) => {
                //       let checkbox = document.getElementById(
                //         elem.custom?.checkBoxId
                //       );
                //       if (checkbox) {
                //         checkbox!.onchange = function (e: any) {
                //           e.target.checked
                //             ? chart.series[i].show()
                //             : chart.series[i].hide();
                //         };
                //       }
                //     });
                //     this.series.forEach((element: any) => {
                //       let index = element.index;
                //       let crosshair = chart.xAxis[0].crosshair;
                //       crosshair.width = index === 0 ? 1 : 2;
                //       chart.xAxis[0].update({
                //         crosshair: crosshair,
                //       });
                //     });
                //     this.axes[0].crosshair.width =
                //       (this.series.length + 2) * 20;
                //   },
                // },
              },
              plotOptions: {
                series: {
                  // pointPlacement: 0.01
                },
                // column: {
                //   pointWidth: 8,
                // },
              },
            },
          },
        ],
      },
    });
    setCheckboxStates(initialCheckboxStates);
  }, [chartSeries]);
  return (
    <div id="stock-return" className={styles['return']}>
      <CustomLegends
        chart={chartRef.current}
        className={styles.legends}
        legends={chartSeries.map((item, idx) => {
          return {
            key: idx.toString(),
            color: item.color,
            name: item?.name,
            symbolType: 'square',
            seriesIndex: idx,
            active: checkboxStates[item.id as keyof typeof checkboxStates],
            onClick(idx) {
              chartRef.current?.series[idx].setVisible(
                !chartRef.current?.series[idx].visible
              );
              const checkboxId = chartRef.current?.series[idx].userOptions.id;
              if (checkboxId)
                toggleCheckbox(checkboxId as keyof typeof checkboxStates);
            },
            onEnter(idx) {
              const point = chartRef.current?.series[idx];
              chartRef.current?.series
                .filter((c) => c.index !== point?.index)
                .forEach((element) => {
                  element.points.map((item) => {
                    item.graphic?.attr({
                      opacity: 0.25,
                    });
                  });
                });
            },
            onLeave(idx) {
              const point = chartRef.current?.series[idx];
              chartRef.current?.series
                .filter((c) => c.index !== point?.index)
                .forEach((element) => {
                  element.points.map((item) => {
                    item.graphic?.attr({
                      opacity: 1,
                    });
                  });
                });
            },
          };
        })}
      />
      <div className={styles.wrapper}>
        <ChartContainer
          id={id}
          className={styles['return_chart_container']}
          loading={loading}
          height={250}
          noData={!chartSeries}
        />

        <div className={styles.datalist}>
          <ul className={styles['x-labels']}>
            {chartSeries[0]?.custom?.data?.map(
              (x: { label: string; value: number }, idx: number) => (
                <li key={idx}>
                  <span>{x.label}</span>
                </li>
              )
            )}
          </ul>
          {chartSeries?.map((section) => (
            <DataListWithCheckbox
              key={section.id}
              id={section.id ?? 'checkbox_noId'}
              label={section.name ?? ''}
              data={section.custom?.data}
              checkboxState={checkboxStates[section.id ?? '']}
              toggleCheckbox={toggleCheckbox}
              valueClass={`${section.id}-value`}
              color={section.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default GroupColumnChartWithDataList;
