import { formatNumber, mergeClass } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { stockChart } from 'highcharts/highstock';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import sharedContext from 'modules/Shared/Context';
import styles from 'public/styles/app/shared/in-out-cash-flow.module.scss';
import { memo, useContext, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';

type Spacings = {
  spacingBottom?: number;
  spacingLeft?: number;
  spacingRight?: number;
  spacingTop?: number;
};
const InOutCashFlow = ({
  data,
  id,
  height = 265,
  mobileHeight,
  width,
  hideLastLabel,
  className,
  numberWrapperClassName,
  spacings,
  visibleYAxis,
  visibleXAxis,
}: {
  data:
  | {
    value: number;
    date: number;
  }[]
  | undefined;
  id: string;
  height?: number;
  mobileHeight?: number;
  width?: number;
  hideLastLabel?: boolean;
  className?: string;
  numberWrapperClassName?: string;
  spacings?: Spacings;
  visibleYAxis?: boolean;
  visibleXAxis?: boolean;
}) => {
  const { t } = useTranslation();
  const { theme } = useContext(sharedContext);
  useLayoutEffect(() => {
    if (!data) return;
    let crosshairX: Highcharts.SVGElement;
    let crosshairY: Highcharts.SVGElement;
    stockChart(`${id}-chart`, {
      chart: {
        style: {
          fontFamily: 'inherit',
        },
        backgroundColor: 'var(--bg)',
        spacingBottom: spacings?.spacingBottom ?? 0,
        spacingLeft: spacings?.spacingLeft ?? -12,
        spacingRight: spacings?.spacingRight ?? 0,
        spacingTop: spacings?.spacingTop ?? 15,
        animation: false,
      },
      plotOptions: {
        series: {
          marker: {
            fillColor: 'var(--blue)',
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

                crosshairX = r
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

                crosshairY = r
                  .path([
                    ['M', left, top + y],
                    ['L', left + width, top + y],
                  ])
                  .attr({
                    'stroke-width': 1,
                    stroke: 'var(--border)',
                    dashstyle: 'LongDash',
                  })
                  .add();
              },
              mouseOut: function () {
                crosshairX.destroy();
                crosshairY.destroy();
              },
            },
          },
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
          const data = this.points?.map((x) => {
            return {
              value: `<div style='display:flex;gap:.1875rem'>${formatNumber(x.y!, { prefix: '' })}</div>`,
              color: x.color?.toString(),
              dir: 'ltr' as 'rtl' | 'ltr',
            };
          });
          if (!data) return '';
          let date = new Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(new Date(this.x as number));
          return createTooltip(data, theme, date);
        },
      },
      title: {
        text: '',
      },
      credits: {
        enabled: false,
      },
      navigator: {
        enabled: false,
      },
      rangeSelector: {
        enabled: false,
      },
      scrollbar: {
        enabled: false,
      },
      time: {
        useUTC: false,
      },
      legend: {
        enabled: false,
      },
      xAxis: {
        type: 'datetime',
        visible: visibleXAxis ?? true,
        crosshair: false,
        lineWidth: 1,
        tickWidth: 0,

        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        labels: {
          style: {
            fontSize: '13px',
          },
        },
      },
      yAxis: [
        {
          showFirstLabel: true,
          showLastLabel: hideLastLabel ? false : true,
          gridLineWidth: 0,
          lineWidth: 0,
          visible: visibleYAxis ?? true,
          labels: {
            style: {
              fontSize: '13px',
              transform: 'translateX(10px)',
            },
            formatter() {
              return formatNumber(this.value as number, { prefix: '' });
            },
            x: -20,
          },
          lineColor: 'var(--blue)',
          opposite: false,
        },
      ],
      series: [
        {
          type: 'spline',
          name: '',
          lineWidth: 2,
          color: 'var(--blue)',
          data: data?.map((x) => [x.date, x.value]),
        },
      ],
    });
  }, [data]);
  return (
    <div id={id} className={mergeClass(styles.inOutCashFlow, className)}>
      <ChartContainer
        width={width}
        loading={false}
        className="cash-flow-chart-fund"
        id={`${id}-chart`}
        height={height}
        mobileHeight={mobileHeight}
        noData={!data?.length}
      />
      <div className={mergeClass(styles.numberWrapper, numberWrapperClassName)}>
        {t('netFlow')} :{' '}
        <ManageNumber
          type='bigNum'
          redGreenColor
          option={{
            prefix: t("baseCurrency")
          }}
          value={data?.[data?.length! - 1]?.value}
          className={styles.cashFlowNumber}
        />
      </div>
    </div>
  );
};
export default memo(InOutCashFlow);
