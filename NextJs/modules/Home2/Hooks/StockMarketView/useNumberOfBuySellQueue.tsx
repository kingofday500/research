import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { stockChart } from 'highcharts/highstock';
import { TSellBuyQueueItem } from 'modules/Home2/Models';
import { IProgressItemWithLabel } from 'modules/Shared/Components/CombinedProgressesWithLabels';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useRouter } from 'next/router';
import { useLayoutEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const CHART_ID = 'number-of-sell-buy-queue';
const CHART_HEIGHT = 122;
export const useNumberOfBuySellQueue = ({
  loading,
  data,
  lastSell,
  lastBuy,
}: {
  loading: boolean;
  data?: TSellBuyQueueItem[];
  lastSell?: number;
  lastBuy?: number;
}) => {
  const { t } = useTranslation();
  const { push } = useRouter();
  const progresses = useMemo(
    () =>
      !!lastBuy && !!lastSell
        ? ([
          {
            color: 'var(--red)',
            percent: (lastSell / (Math.abs(lastSell) + lastBuy)) * 100,
            text: (
              <ManageNumber
                type='bigNum'
                className='red'
                value={lastSell}
                option={{
                  suffix: t('queueValueSell'),
                }}
              />
            ),
          },
          {
            color: 'var(--green)',
            percent: (lastBuy / (Math.abs(lastSell) + lastBuy)) * 100,
            text: (
              <ManageNumber
                type='bigNum'
                className='green'
                value={lastBuy}
                option={{
                  suffix: t('queueValueBuy'),

                }}
              />
            ),
          },
        ] as IProgressItemWithLabel[])
        : [],
    [lastBuy, lastSell]
  );
  useLayoutEffect(() => {
    if (loading || !data?.length) return;
    stockChart({
      chart: {
        style: {
          fontFamily: 'inherit',
        },
        spacingBottom: 20,
        spacingLeft: 20,
        height: CHART_HEIGHT,
        renderTo: CHART_ID,
        backgroundColor: 'var(--bg)',
      },
      tooltip: {
        enabled: true,
        useHTML: true,
        shadow: false,
        shared: true,
        padding: 0,
        borderRadius: 10,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          const date = new Intl.DateTimeFormat('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          }).format(new Date(this.x as number));

          return chartTooltipWrapper(`${this.points?.map((point) => `<span style="color:${point.color}">${point.y}</span>`).join("")} ${date}`, undefined, undefined, 'font-weight: 700;');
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
        labels: {
          style: {
            fontSize: '13px',
          },
        },
      },
      time: {
        useUTC: false,
      },
      yAxis: [
        {
          gridLineWidth: 0,
          lineWidth: 0,
          lineColor: 'var(--border)',
          opposite: false,
          showLastLabel: true,
          labels: {
            align: 'center',
            style: {
              fontSize: '13px',
            },
          },
        },
      ],
      series: [
        {
          name: t('numberOfSellQueue'),
          color: 'var(--red)',
          lineWidth: 3,
          data: data?.map((x) => [x.date, x.sell]) ?? [],
          type: 'spline',
        },
        {
          name: t('numberOfBuyQueue'),
          color: 'var(--green)',
          lineWidth: 3,
          data: data?.map((x) => [x.date, x.buy]) ?? [],
          type: 'spline',
        },
      ],
    });
  }, [data]);
  return {
    CHART_ID,
    progresses,
    height: CHART_HEIGHT,
    push,
    t,
  };
};
