import { toPersianDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { chart } from 'highcharts';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import {
  default as sharedContext
} from 'modules/Shared/Context';
import context from 'modules/Stock/Details/Context';
import { TCashProfits } from 'modules/Stock/Details/Models';
import { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const ProfitSharing = ({
  data,
  loading,
}: {
  data: TCashProfits[] | undefined;
  loading: boolean;
}) => {
  const { t } = useTranslation();
  const ctx = useContext(context);
  const { theme } = useContext(sharedContext);

  useEffect(() => {
    if (!data) return;

    const formattedData = data
      ?.map((item) => {
        if (!item.fiscalYear) return null;
        const dateStr = toPersianDate(new Date(item.fiscalYear), {
          year: 'numeric',
          month: 'numeric',
        });

        return item.dividendPercentage && item.dividendPercentage > 100
          ? {
            name: dateStr,
            y: 120,
            url: item.url,
            originalData: item.dividendPercentage,
            profitShare: item.dividendPerShare,
            pureProfit: item.earningsPerShareAfterTax,
            since: item.dateTime,
            color: {
              linearGradient: {
                x1: 0,
                x2: 0,
                y1: 0,
                y2: 1,
              },
              stops: [
                [0, 'var(--bg)'],
                [1, 'var(--purple)'],
              ],
            },
          }
          : {
            name: dateStr,
            y: item.dividendPercentage,
            url: item.url,
            originalData: item.dividendPercentage,
            profitShare: item.dividendPerShare,
            pureProfit: item.earningsPerShareAfterTax,
            since: item.dateTime,
          };
      })
      .filter((item) => item && item.y);

    const slicedData = detectingIsMobile() ? formattedData?.slice(-5) : formattedData;

    chart({
      chart: {
        type: 'column',
        renderTo: 'stock-profit-sharing-chart',
        backgroundColor: 'var(--bg)',
        style: {
          fontFamily: 'inherit',
        },
        plotShadow: false,
        spacingRight: 40,
      },
      tooltip: {
        useHTML: true,
        shadow: false,
        backgroundColor: 'transparent',
        borderWidth: 0,
        formatter() {
          const point = this.point as any;
          const dataValue = point.originalData ?? point.y;
          const profitShare = point.pureProfit ?? '-';
          const pureProfit = point.profitShare ?? '-';
          const since = point.since;
          const html = chartTooltipWrapper(
            `<div style="display:flex;flex-flow:column;gap:.3125rem">
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;color:var(--purple);font-size:.8125rem">
                                <span>${thousondSeparator(dataValue)}%</span>
                                <span>${t('dividedPercentage')}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;font-size:.8125rem">
                                <span>${thousondSeparator(profitShare)}</span>
                                <span>${t('netProfitWithBaseCurrency')}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;font-size:.8125rem">
                                <span>${thousondSeparator(pureProfit)}</span>
                                <span>${t('dividedNetAmountWithBaseCurrency')}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;font-size:.8125rem">
                          <span>  ${
                            since ? toPersianDate(new Date(since)) || '-' : '-'
                          }  </span>
                             <span>${t('assemblyDate')}</span>
                                               
                            </div>
                         </div>
                        `,
            theme
          );
          return html;
        },
      },
      xAxis: {
        type: 'category',
        minPadding: 0.03,
        maxPadding: 0.03,
        crosshair: {
          // width: 80,
          color: 'var(--hover)',
        },
        labels: {
          style: {
            fontSize: '13px',
          },
          formatter: function () {
            const url = slicedData?.find(
              (item) => item?.name === this.value
            )?.url;
            return `<span>${url
                ? `<a class="chart-date-label" href="${url}" target="_blank">${this.value}</a>`
                : this.value
              }</span>`;
          },
          useHTML: true,
        },
        tickColor: 'transparent',
        lineColor: 'transparent',
      },
      legend: {
        enabled: false,
      },
      credits: {
        enabled: false,
      },
      yAxis: {
        labels: {
          formatter() {
            const value = this.value as number;
            return `${thousondSeparator(value)} % `;
          },
          style: {
            color: '#666',
            fontSize: '13px',
          },
        },
        max: slicedData?.some((x) => x?.originalData ?? 0 > 100) ? 120 : null,
        plotLines: [
          slicedData?.some((x) => x?.originalData ?? 0 > 100)
            ? {
              value: 120,
              dashStyle: 'LongDash',
              label: {
                text: '+100%',
                style: {
                  fontSize: '13px',
                },
                x: -40,
                y: -10,
              },
              color: 'transparent',
            }
            : {},
        ],
        opposite: false,
        gridLineColor: 'var(--border)',
        gridLineDashStyle: 'LongDash',
        showLastLabel: slicedData?.some((x) => x?.originalData ?? 0 > 100)
          ? false
          : true,
        title: {
          text: '',
        },
      },
      plotOptions: {
        column: {
          grouping: false,
          maxPointWidth: 60,
        },
      },
      series: [
        {
          type: 'column',
          color: 'var(--purple)',
          data: slicedData as Highcharts.PointOptionsObject[],
          dataGrouping: {
            enabled: false,
          },
        },
      ],
    });
  }, [detectingIsMobile, ctx?.instrumentIsin, loading]);

  return (
    <div id="stock-profit-sharing" className="vertical-scroll-bar">
      <div className="wrapper">
        <ChartContainer
          id="stock-profit-sharing-chart"
          loading={loading}
          noData={data?.length === 0 || !data}
        />
      </div>
    </div>
  );
};

export default ProfitSharing;