import { conditionalColor } from 'helpers/utils/color';
import { toPersianDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { stockChart } from 'highcharts/highstock';
import { ArrowLeft } from 'iconsax-react';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Shared/Context';
import { TradeHistoryItem } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/shared/trade-history-modal/mobile-collapsed-row.module.scss';
import { CSSProperties, useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import NumericWithRedSuffix from '../Screener/Cells/NumericWithRedSuffix';
import PriceAndPercent from '../Screener/Cells/PriceAndPercent';
const MobileCollapsedRow = (
  props: TradeHistoryItem & { onBack?: () => void; symbol?: string }
) => {
  const [loading, toggleLoading] = useState(true);
  const { theme } = useContext(context);
  const { t } = useTranslation();
  const percents = useMemo(() => {
    const totalBuyQuantity =
      props.individualBuyQuantity === null ||
        props.corporationBuyQuantity === null
        ? null
        : props.individualBuyQuantity + props.corporationBuyQuantity;
    const totalSellQuantity =
      props.individualSellQuantity === null ||
        props.corporationSellQuantity === null
        ? null
        : props.individualSellQuantity + props.corporationSellQuantity;

    const individualBuyQuantityChangePercent =
      totalBuyQuantity !== null
        ? Math.round((100 * props.individualBuyQuantity!) / totalBuyQuantity)
        : null;
    const corporationBuyQuantityChangePercent =
      totalBuyQuantity !== null
        ? Math.round((100 * props.corporationBuyQuantity!) / totalBuyQuantity)
        : null;
    const individualSellQuantityChangePercent =
      totalSellQuantity !== null
        ? Math.round((100 * props.individualSellQuantity!) / totalSellQuantity)
        : null;
    const corporationSellQuantityChangePercent =
      totalSellQuantity !== null
        ? Math.round((100 * props.corporationSellQuantity!) / totalSellQuantity)
        : null;
    return {
      individualBuyQuantityChangePercent,
      corporationBuyQuantityChangePercent,
      individualSellQuantityChangePercent,
      corporationSellQuantityChangePercent,
    };
  }, []);
  useEffect(() => {
    const cdt = new Date();
    const dataSery = props.todayCandles.map((x: string) => {
      const splitted = x.split('|');
      const [hour, minute] = splitted[0].split(':');
      const value = parseInt(splitted[1]);
      let valueChange =
        props.closingPriceYesterday && value
          ? value - (props.closingPriceYesterday ?? 0)
          : 0;
      const percentageChange = props.closingPriceYesterday
        ? (100 * valueChange) / (props.closingPriceYesterday ?? 0)
        : 0;
      return {
        x: new Date(
          cdt.getFullYear(),
          cdt.getMonth(),
          cdt.getDate(),
          parseInt(hour),
          parseInt(minute),
          0
        ).getTime(),
        y: percentageChange,
        value,
      };
    });
    let crosshair: Highcharts.SVGElement;
    stockChart({
      chart: {
        height: 70,
        renderTo: 'today-trade-history-chart',
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        spacing: [0, 0, 0, 0],
        margin: [0, 0, 0, 0],
        //animation: false,
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
      },
      plotOptions: {
        series: {
          //animation: false,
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
                    ['L', left + x, top + height / 2],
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
          marker: {
            radius: 2,
          },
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
        useHTML: true,
        shadow: false,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          const dt: any = this.points?.[0];
          if (!dt) return '';
          let date = new Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(dt.x);
          let percentChange = dt.point.y;
          const changeRow = `<span style="display:flex;font-size:.8125rem;flex-flow:column;justify-content:space-between;">
          <span style="color:${conditionalColor(
            percentChange,
            theme
          )};">${Math.round(percentChange)}%</span>
          </span>`;
          const res = createTooltip(
            [
              {
                value: thousondSeparator(dt.point.value, { decimalLength: 0 }),
              },
              '',
              changeRow,
            ],
            theme,
            date
          );
          return res;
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
      legend: {
        enabled: false,
      },
      xAxis: {
        type: 'datetime',
        crosshair: false,
        lineWidth: 1,
        tickWidth: 0,
        lineColor: 'var(--border)',
        tickColor: 'var(--border)',
        labels: {
          enabled: false,
        },
      },
      yAxis: {
        labels: {
          enabled: false,
        },
        gridLineWidth: 0,
        plotLines: [
          {
            color: 'var(--border)',
            width: 1,
            value: 0,
            dashStyle: 'LongDash',
          },
        ],
      },
      series: [
        {
          type: 'areaspline',
          name: '',
          color: 'var(--green)',
          negativeColor: 'var(--red)',
          threshold: 0,
          fillColor: {
            linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [
              [0, 'rgba(0, 169, 127, 0.1)'],
              [1, 'rgba(2, 195, 164, 0)'],
            ],
          },
          negativeFillColor: {
            linearGradient: { x1: 0, y1: 1, x2: 0, y2: 0 },
            stops: [
              [0, 'rgba(247, 82, 95, 0.1)'],
              [1, 'rgba(247, 82, 95, 0)'],
            ],
          },
          data: dataSery,
        },
      ],
    });
    toggleLoading(false);
  }, []);
  return (
    <div className={styles.collapsedRow}>
      <div className={styles.heading}>
        <span>{`${t('tradeHistory')} ${props.symbol}`}</span>
        <Button onClick={props.onBack} variant="ghost" icon={<ArrowLeft />} />
      </div>
      <div className={styles.content}>
        <ul className={styles.info}>
          <li>
            <span>{t('date')}</span>
            <strong>{toPersianDate(props.dateTime)}</strong>
          </li>
          <li>
            <span>{t('volume')}</span>
            <strong>
              <NumericWithRedSuffix
                value={props.quantity}
                refSuffix={props.suspiciousValue}
              />
            </strong>
          </li>
          <li>
            <span>{t('value')}</span>
            <strong>
              <ManageNumber
                type='bigNum'
                tooltipPrefix={t("baseCurrency")}
                value={props.tradedCapital}
              />
            </strong>
          </li>
          <li>
            <span>{t('count')}</span>
            <strong>
              <ManageNumber
                type='bigNum'
                tooltipPrefix={t("baseCurrency")}
                value={props.tradedCount}
              />
            </strong>
          </li>{' '}
          <li>
            <span>{t('closePriceAndPercent')}</span>
            <strong>
              <span className="ltr">
                <PriceAndPercent
                  recordId="0"
                  value={props.closePrice}
                  percent={props.closePriceChangePercent}
                />
              </span>
            </strong>
          </li>
          <li>
            <span>{t('lastPriceAndPercent')}</span>
            <strong>
              <span className="ltr">
                <PriceAndPercent
                  recordId="0"
                  value={props.lastPrice}
                  percent={props.lastPriceChangePercent}
                />
              </span>
            </strong>
          </li>
        </ul>
        <table className={styles.buyTbl}>
          <thead>
            <tr>
              <th>{t('buyVolumeAndPercent')}</th>
              <th>{`${t('value')} ${t('buy')}`}</th>
              <th>{`${t('count')} ${t('buy')}`}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              style={
                {
                  '--progress-width': `${percents.individualBuyQuantityChangePercent}%`,
                } as CSSProperties
              }
            >
              <td>
                <ManageNumber
                  type='bigNum'
                  value={props.individualBuyQuantity}
                />{' '}
                ({percents.individualBuyQuantityChangePercent}%)
              </td>
              <td>
                <ManageNumber
                  type='bigNum'
                  value={props.individualBuyCapital}
                />
              </td>
              <td>
                <ManageNumber
                  type='number'

                  value={props.individualBuyCount}
                />{' '}
                {t('real')}
              </td>
            </tr>
            <tr
              style={
                {
                  '--progress-width': `${percents.corporationBuyQuantityChangePercent}%`,
                } as CSSProperties
              }
            >
              <td>
                <ManageNumber
                  type='bigNum'

                  value={props.corporationBuyQuantity}
                />{' '}
                ({percents.corporationBuyQuantityChangePercent}%)
              </td>
              <td>
                <ManageNumber
                  type='bigNum'

                  value={props.corporationBuyCapital}
                />
              </td>
              <td>
                <ManageNumber
                  type='number'

                  value={props.corporationBuyCount}

                />{' '}
                {t('legal')}
              </td>
            </tr>
          </tbody>
        </table>
        <table className={styles.sellTbl}>
          <thead>
            <tr>
              <th>{t('sellVolumeAndPercent')}</th>
              <th>{`${t('value')} ${t('sell')}`}</th>
              <th>{`${t('count')} ${t('sell')}`}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              style={
                {
                  '--progress-width': `${percents.individualSellQuantityChangePercent}%`,
                } as CSSProperties
              }
            >
              <td>
                <ManageNumber
                  type='bigNum'

                  value={props.individualSellQuantity}
                />{' '}
                ({percents.individualSellQuantityChangePercent}%)
              </td>
              <td>
                <ManageNumber
                  type='bigNum'

                  value={props.individualSellCapital}
                />
              </td>
              <td>
                <ManageNumber
                  type='number'

                  value={props.individualSellCount}
                />{' '}
                {t('real')}
              </td>
            </tr>
            <tr
              style={
                {
                  '--progress-width': `${percents.corporationSellQuantityChangePercent}%`,
                } as CSSProperties
              }
            >
              <td>
                <ManageNumber
                  type='bigNum'

                  value={props.corporationSellQuantity}
                />{' '}
                ({percents.corporationSellQuantityChangePercent}%)
              </td>
              <td>
                <ManageNumber
                  type='bigNum'

                  value={props.corporationSellCapital}
                />
              </td>
              <td>
                <ManageNumber
                  type='number'

                  value={props.corporationSellCount}
                />{' '}
                {t('legal')}
              </td>
            </tr>
          </tbody>
        </table>
        <strong className={styles.chartHeading}>{t('priceChart')}</strong>
        <ChartContainer
          height={70}
          width={'100%'}
          id="today-trade-history-chart"
          loading={loading}
          noData={false}
          empty={{
            type: 2,
            size: 30,
            noText: true,
          }}
        />
      </div>
    </div>
  );
};
export default MobileCollapsedRow;
