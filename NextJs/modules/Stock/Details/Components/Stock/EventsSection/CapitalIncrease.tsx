import { toPersianDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { chart } from 'highcharts';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import { default as sharedContext } from 'modules/Shared/Context';
import context from 'modules/Stock/Details/Context';
import { ICapitalChangeEvent } from 'modules/Stock/Details/Models';
import { useContext, useEffect } from 'react';
import ReactDOMServer from 'react-dom/server';
import { useTranslation } from 'react-i18next';

const CapitalIncrease = ({
  data,
  loading,
}: {
  data: ICapitalChangeEvent[] | undefined;
  loading: boolean;
}) => {
  const { t } = useTranslation();
  const ctx = useContext(context);
  const { theme } = useContext(sharedContext);

  useEffect(() => {
    if (!data) return;

    const formattedData = data
      ?.sort((a, b) => {
        const dateA = a.registerDate;
        const dateB = b.registerDate;
        return new Date(dateA).getTime() - new Date(dateB).getTime();
      })
      .map((item) => {
        const date = item.registerDate;
        if (!date) return null;

        const dateStr = toPersianDate(new Date(date), {
          year: 'numeric',
          month: 'numeric',
        });

        return item.capitalValuePercentage && item.capitalValuePercentage > 100
          ? {
              name: dateStr,
              y: 120,
              url: item.url,
              originalData: item.capitalValuePercentage,
              capitalIncreaseAmount: item.capitalValue,
              earningApprovals: item.earningApprovals,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--turquise)'],
                ],
              },
            }
          : {
              name: dateStr,
              y: item.capitalValuePercentage,
              url: item.url,
              capitalIncreaseAmount: item.capitalValue,
              earningApprovals: item.earningApprovals,
            };
      })
      .filter((item) => item && item.y);

    const slicedData = detectingIsMobile()
      ? formattedData?.slice(-5)
      : formattedData;

    chart({
      chart: {
        type: 'column',
        renderTo: 'stock-capital-increase-chart',
        backgroundColor: 'var(--bg)',
        plotShadow: false,
        zooming: {
          mouseWheel: {
            enabled: false,
          },
        },
        style: {
          fontFamily: 'inherit',
        },
      },
      tooltip: {
        useHTML: true,
        shadow: false,
        backgroundColor: 'transparent',
        borderWidth: 0,
        formatter() {
          const point = this.point.options as any;
          const dataValue = point.originalData ?? this.y;
          const capitalIncreaseAmount = point.capitalIncreaseAmount ?? '-';
          const earningApprovals = point.earningApprovals ?? '-';
          const mappedEarningApprovals = earningApprovals.map(
            (x: any, key: any) => (
              <div className="earning-approvals" key={key}>
                <span>
                  {x.percentage !== 0
                    ? `${thousondSeparator(x.percentage)}%`
                    : '-'}
                </span>{' '}
                <span>{x.earningTypeName}</span>
              </div>
            )
          );
          const html = chartTooltipWrapper(
            `<div style="display:flex;flex-flow:column;gap:.3125rem">
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;color:var(--turquise);font-size:.8125rem">
                                <span>${thousondSeparator(dataValue)}%</span>
                                <span>${t('capitalIncreasePercentage')}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;font-size:.8125rem">
                                <span>${ReactDOMServer.renderToString(
                                  mappedEarningApprovals
                                )}</span>
                                <span>${t('type')}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;font-size:.8125rem">
                                <span>${formatNumber(capitalIncreaseAmount, {
                                  prefix: '',
                                })}</span>
                                <span>${t('capitalIncreaseAmountWithBaseCurrency')}</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;gap:1.125rem;font-size:.8125rem">
                               <span> ${this.point.name ?? '-'} </span>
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
            return `<span>${
              url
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
          color: 'var(--turquise)',
          data: slicedData as any,
          dataGrouping: {
            enabled: false,
          },
        },
      ],
    });
  }, [detectingIsMobile, ctx?.instrumentIsin, loading]);

  return (
    <div id="stock-capital-increase" className="vertical-scroll-bar">
      <div className="wrapper">
        <ChartContainer
          id="stock-capital-increase-chart"
          loading={loading}
          noData={data?.length === 0 || !data}
        />
      </div>
    </div>
  );
};

export default CapitalIncrease;
