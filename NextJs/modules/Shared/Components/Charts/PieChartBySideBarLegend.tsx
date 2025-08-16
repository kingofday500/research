import { stockChart, StockChart } from 'highcharts/highstock';

import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomLegends, {
  LegendItem,
} from 'modules/Shared/Components/CustomLegends';
import { fieldAssetChart } from 'modules/Shared/Models';
import styles from 'public/styles/app/shared/charts/Pie-chart-by-sideBar-legend.module.scss';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
export type KeyValue = {
  key: string;
  value: number;
  code?: string;
  extraValue?: any;
};
interface Props {
  data: KeyValue[] | undefined;
  title: string | (() => string);
  id: string;
  loading?: boolean;
  height?: string | number;
  hasLineThrough?: boolean;
  hasCollapse?: boolean;
  onClick?: (code: string) => void;
}
const PieChartBySideBarLegend = ({
  data,
  title,
  loading,
  height,
  id,
  hasLineThrough,
  hasCollapse,
  onClick: modalClick,
}: Props) => {
  const { t } = useTranslation();
  const [chartState, setChartState] = useState<StockChart | null>(null);
  let chartSeries: Highcharts.XrangePointOptionsObject[] = [];

  const assetsColors = useMemo(
    () => ['#9575cd', '#26c6da', '#ff9800', '#448aff ', '#f7525f', '#00a97f'],
    []
  );
  const legends = useMemo(() => {
    return data?.map((item, idx) => ({
      seriesIndex: idx,
      key: idx.toString()!,
      code: item?.code,
      symbolType: 'square',
      color:
        item.key === fieldAssetChart.otherAssets ||
        item.key === fieldAssetChart.ShareholdersBelowOnePercent
          ? 'var(--icon)'
          : chartState?.series[0].points[idx].color,
      symbolColor:
        item.key === fieldAssetChart.otherAssets ||
        item.key === fieldAssetChart.ShareholdersBelowOnePercent
          ? 'var(--border)'
          : chartState?.series[0].points[idx].color,
      name: item.key,
      value: item.value
        ? thousondSeparator(item.value, { suffix: '%' })
        : t('dontHave'),
      stockCount: item.extraValue,
      opacity: 1,
      onClick: (idx) => {
        // chartState?.series[0].points[idx].setVisible(
        //   !chartState?.series[0].points[idx].visible
        // );
        if (item.code && modalClick) {
          modalClick(item?.code);
        } else {
          null;
        }
      },
      onEnter: (idx) => {
        const point = chartState?.series[0].points[idx];
        point?.update({
          dataLabels: {
            enabled: true,
            formatter: function () {
              return `<span style="color:${point?.name === fieldAssetChart.otherAssets || point?.name === fieldAssetChart.ShareholdersBelowOnePercent ? 'var(--icon)' : point?.color}"> <div class='text-center'>${thousondSeparator(point?.y)} %</div> <div style='display:flex;gap:.1875rem'><span>${t('stock')}</span>${point?.x ? formatNumber(point?.x, { prefix: '' }) : ''}</div> </span>`;
            },
            useHTML: true,
          },
        });
        chartState?.series[0].points
          .filter((c: any) => c.index !== point?.index)
          .forEach((element: any) => {
            element.graphic?.attr({
              opacity: 0.25,
            });
          });
      },
      onLeave: (idx) => {
        const point = chartState?.series[0].points[idx];
        point?.update({
          dataLabels: {
            enabled: false,
          },
        });
        chartState?.series[0].points
          .filter((c: any) => c.index !== point?.index)
          .forEach((element: any) => {
            element.graphic?.attr({
              opacity: 1,
            });
          });
      },
    })) as LegendItem[];
  }, [chartState]);
  useEffect(() => {
    if (!data || !data.length) return;
    data.forEach((x: KeyValue, i: number) => {
      chartSeries.push({
        name: x.key,
        y: x.value,
        color:
          x.key === fieldAssetChart.otherAssets ||
          x.key === fieldAssetChart.ShareholdersBelowOnePercent
            ? 'var(--border)'
            : assetsColors[i],
        x: x.extraValue ?? null,
      });
    });
    setChartState(
      stockChart({
        chart: {
          renderTo: id,
          backgroundColor: 'var(--bg)',
          plotShadow: false,
          spacingTop: 20,
          spacingBottom: 0,
          marginTop: 0,
          height: 'auto',
          type: 'pie',
          style: {
            fontFamily: 'inherit',
          },
          zooming: {
            mouseWheel: {
              enabled: false,
            },
          },
        },
        title: {
          text: '',
          align: 'center',
          verticalAlign: 'top',
          y: 160,
        },
        rangeSelector: {
          enabled: false,
        },
        scrollbar: {
          enabled: false,
        },
        navigator: {
          enabled: false,
        },
        credits: {
          enabled: false,
        },
        legend: {
          enabled: false,
        },
        tooltip: {
          enabled: false,
        },
        accessibility: {
          point: {
            valueSuffix: '%',
          },
        },
        plotOptions: {
          pie: {
            showInLegend: true,
            allowPointSelect: true,
            innerSize: 110,
            cursor: 'pointer',
            size: 160,
            borderRadius: 0,
            // center: ['50%', '60%'],
            dataLabels: {
              enabled: false,
              style: {
                textOutline: 'transparent',
                fontSize: '14px',
                fontWeight: '400',
              },
              distance: -80,
              y: chartSeries.some((e) => e.x) ? 0 : 0,
              x: chartSeries.some((e) => e.x) ? 0 : 0,
            },
            events: {
              mouseOut: function () {
                this.chart.hoverPoints?.forEach((p) => {
                  p.update(
                    {
                      dataLabels: {
                        enabled: false,
                      },
                    },
                    false,
                    false
                  );
                });
              },
            },
            point: {
              events: {
                mouseOver: function (e: any) {
                  const wrapper: any = document
                    .getElementById(`custom-legends-container-${id}`)
                    ?.getElementsByClassName('legend');
                  [...wrapper]?.forEach((element) => {
                    if (+e.target.index !== +element.dataset.index) {
                      element.classList.add('legend-deactive');
                    }
                  });
                  let name = this.name,
                    color = this.color,
                    y = this.y,
                    x = this.x;
                  this.series.data.forEach((p) => {
                    p.update(
                      {
                        dataLabels: {
                          enabled: false,
                        },
                      },
                      false,
                      false
                    );
                  });

                  this.update({
                    dataLabels: {
                      enabled: true,
                      formatter: function () {
                        return `<span style="color:${name === fieldAssetChart.otherAssets || name === fieldAssetChart.ShareholdersBelowOnePercent ? 'var(--icon)' : color}"> <div class='text-center'>${thousondSeparator(y)} %</div> ${`<div style='display:flex;justify-content:center'><span>${t('stock')}</span>${x ? formatNumber(x, { prefix: '' }) : ''}</div>`} </span>`;
                      },
                      useHTML: true,
                    },
                  });
                },
                mouseOut: function (e: any) {
                  const wrapper: any = document
                    .getElementById(`custom-legends-container-${title}`)
                    ?.getElementsByClassName('legend');
                  if (wrapper) {
                    Array.from(wrapper).forEach((element:any) => {
                      if (+e.target.index !== +element.dataset.index) {
                        element.classList.remove('legend-deactive');
                      }
                    });
                  }
                  this.update({
                    dataLabels: {
                      enabled: false,
                    },
                  });
                },
              },
            },
          },
        },
        responsive: {
          rules: [
            {
              condition: {
                maxWidth: 778,
              },
              chartOptions: {
                chart: {
                  height: 220,
                },
              },
            },
          ],
        },
        series: [
          {
            type: 'pie',
            data: chartSeries,
          },
        ],
      })
    );
  }, [data]);
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>
        {typeof title === 'string' ? t(title) : title?.()}
      </h3>
      <div className={styles.wrapper_chart_legend}>
        {!data || !data.length ? null : (
          <div
            className={styles['custom-legends-wrapper']}
            id={`custom-legends-container-${id}`}
          >
            <CustomLegends
              legends={legends??[]}
              chart={chartState}
              hasLineThrough={hasLineThrough}
              hasCollapse={hasCollapse}
              layout="vertical"
              nameDataLabel={'stockCount'}
            />
          </div>
        )}
        <ChartContainer
          id={id}
          className={styles.pie_chart}
          loading={loading ?? false}
          height={height}
          noData={!data || !data.length}
          empty={{
            type: 1,
          }}
        />
      </div>
    </div>
  );
};
export default PieChartBySideBarLegend;
