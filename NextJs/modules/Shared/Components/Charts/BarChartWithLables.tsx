import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import styles from 'public/styles/app/shared/return-chart.module.scss';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export interface IBarChartWithLablesProps {
  title: string;
  value: number | undefined;
  color: string;
}

const BarChartWithLables = ({
  seriesData,
  isin,
}: {
  seriesData: IBarChartWithLablesProps[];
  isin: string | undefined;
}) => {
  const { t } = useTranslation();
  const isNoData = seriesData.every(
    (prop: IBarChartWithLablesProps) => prop.value == null
  );
  useEffect(() => {
    const chartSeriesData: any[] = seriesData.map((series: any) => ({
      name: t(series.title),
      y: series.value! > 100 ? 100 : series.value!,
      color:
        series.value! > 100
          ? {
              linearGradient: {
                x1: 0,
                x2: 0,
                y1: 0,
                y2: 1,
              },
              stops: [
                [0, 'var(--bg)'],
                [1, series.color],
              ],
            }
          : series.color,
    }));

    stockChart({
      chart: {
        type: 'column',
        backgroundColor: 'var(--bg)',
        renderTo: 'stock-return',
        marginRight: 0,
        spacingBottom: -5,
        spacingTop: 10,
        spacingLeft: 0,
        spacingRight: 0,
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
      },
      credits: {
        enabled: false,
      },
      rangeSelector: {
        enabled: false,
      },
      xAxis: {
        categories: [''],
        crosshair: {
          width: 100,
          color: 'var(--hover)',
        },
        lineColor: 'transparent',
        labels: {
          enabled: false,
        },
        tickColor: 'transparent',
      },
      yAxis: {
        gridLineColor: 'var(--border)',
        gridLineDashStyle: 'LongDash',
        title: {
          text: '',
        },
        opposite: false,
        labels: {
          enabled: false,
        },
        plotLines: [
          {
            value: 0,
            dashStyle: 'Solid',
            width: 1,
            color: 'var(--border)',
          },
        ],
      },
      plotOptions: {
        column: {
          maxPointWidth: 20,
          borderWidth: 0,
          borderRadius: 4,
          groupPadding: 0.01,
          dataLabels: {
            enabled: true,
            formatter: function () {
              return thousondSeparator(this.y, { suffix: '%' });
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
      tooltip: {
        enabled: false,
        shared: true,
      },
      series: [
        {
          type: 'column',
          data: chartSeriesData,
        },
      ],
    });
  }, [isin]);

  return (
    <div
      id="return"
      className={mergeClass(styles.return, [isNoData, styles.noData])}
    >
      <ChartContainer
        id="stock-return"
        loading={false}
        height={166}
        noData={isNoData}
      />
      {!isNoData ? (
        <>
          <div className={styles['top-list']} data-testid="top-list">
            {seriesData
              .map((series: any) => {
                return (
                  <span key={series.title} style={{ color: series.color }}>
                    {t(series.title)}
                  </span>
                );
              })
              .reverse()}
          </div>
        </>
      ) : null}
    </div>
  );
};

export default BarChartWithLables;
