import { chartTooltipWrapper } from 'helpers/utils/tooltip';
import { chart } from 'highcharts';
import sharedContext from 'modules/Shared/Context';
import useDonutData from 'modules/Shared/Hooks/Screener/useDonutData';
import { CSSProperties, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Tooltip } from 'react-kod';
interface IDonut {
  index: number;
  name: string;
  sum?: number;
  value?: string;
  columnData: any;
  groupName?: string;
  color?: string;
  columnId: number;
}
const Donut = (props: IDonut) => {
  const chartId = `${props.name}-${props.index}${props.groupName ? `-${props.groupName}` : ''}`;
  const { theme } = useContext(sharedContext);
  const { t } = useTranslation();
  const result = useDonutData(props);
  useEffect(() => {
    if (!result.length) return;
    const size = 90;
    chart({
      chart: {
        renderTo: chartId,
        height: size,
        width: size,
        backgroundColor: 'transparent',
        style: {
          fontFamily: 'inherit',
        },
      },
      credits: {
        enabled: false,
      },
      title: {
        verticalAlign: 'middle',
        floating: true,
        align: 'center',
        text: `${props.sum?.toFixed(2)}%`,
        useHTML: true,
        style: {
          fontWeight: 'normal',
          fontSize: '12px',
        },
      },
      tooltip: {
        enabled: false,
        useHTML: true,
        shared: true,
        shadow: false,
        borderRadius: 0,
        borderWidth: 0,
        backgroundColor: 'transparent',
        formatter: function () {
          let html = '';
          for (let p of result.slice(0, 4) ?? []) {
            html += `<div style="direction:rtl;display:inline-flex;align-items:center;"><span style="display:inline-block;max-width:100px;white-space:nowrap;text-overflow: ellipsis;overflow: hidden;">${p.Key}</span>: ${p.Value}</div>`;
          }
          if (result.length > 4)
            html += '<div style="text-align:right;">...</div>';
          return chartTooltipWrapper(
            html,
            theme,
            undefined,
            `display:flex;flex-direction:column;`
          );
        },
      },

      plotOptions: {
        pie: {
          innerSize: size - 20,
          borderRadius: 8,
          size: size - 10,
          borderWidth: 0,
          slicedOffset: 0,
          dataLabels: {
            enabled: false,
          },
        },
      },
      series: [
        {
          type: 'pie',

          data: [
            {
              name: 'fake',
              color: '#eee',
              y: 1,
            },
          ],
        },
        {
          type: 'pie',
          data: [
            {
              name: t('all') ?? '',
              y: props.sum,
              color: props.color,
              sliced: true,
            },
            {
              x: t('others'),
              y: 100 - (props.sum ?? 0),
              sliced: false,
              color: 'transparent',
            },
          ],
        },
      ],
    });
  }, [result]);
  return (
    <Tooltip
      className="screener-donut-tooltip"
      style={
        {
          '--tooltip': 'var(--bg)',
          boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.2)',
        } as CSSProperties
      }
      title={
        <div
          style={{
            color: 'var(--text)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {result.map((x, idx) => (
            <div key={idx}>
              {x.Key}: {x.Value}
            </div>
          ))}
        </div>
      }
    >
      <div id={chartId}>-</div>
    </Tooltip>
  );
};
export default Donut;
