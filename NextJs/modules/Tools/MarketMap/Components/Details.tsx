import { apiMaskAddresses } from 'config/api/addresses';
import { navigateToTechnicalAnalysis } from 'config/routes';
import { convertFromUnixToDateTime, substractDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { dateFormat } from 'highcharts';
import ChartFilter from 'modules/MarketOverview/Components/Shared/ChartFilter';
import LineChartByBackGroundStatus from 'modules/Shared/Components/Charts/LineChartByBackGroundStatus';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import { ChartFilterProps, ChartRangeType } from 'modules/Shared/Models';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/tools/market-map/details-modal.module.scss';
import { useContext, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import { DataItem } from '../model';
import HeaderDetails from './HeaderDetails';

const Details = ({
  data,
  selectDataItem,
}: {
  data: DataItem;
  selectDataItem: (data: DataItem | null) => void;
}) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const { theme } = useContext(sharedContext);
  const { push } = useRouter();
  const { t } = useTranslation();

  const prevYear = substractDate({ offset: 1, type: 'year' });
  const [filter, setFilter] = useState<ChartFilterProps>({
    dates: [prevYear, new Date()],
    range: ChartRangeType.OneYear,
  });

  const min = useMemo(() => filter.dates[0]?.getTime(), [filter]);
  const max = useMemo(() => filter.dates[1]?.getTime(), [filter]);

  const [_, loading, historyData] = useApi<[number, number][]>({
    autoGetUrl: `${apiMaskAddresses.marketMapClosingPriceHistory}?isin=${data.instrumentIsin}`,
    cachingLifeTimeInSeconds: 600,
  });

  const series = [
    {
      type: 'spline',
      name: t('finalPrice'),
      color: 'var(--bg)',
      lineWidth: 2,
      data:
        historyData?.map((x) => [convertFromUnixToDateTime(x[0]), x[1]]) ?? [],
    },
  ];

  const detailsTooltipFormatter = (points: any): string => {
    const data = points?.map((x: any) => ({
      value: thousondSeparator(x.y!),
      color: 'var(--text)',
    }));
    if (!data) return '';
    const date = dateFormat('%Y/%m/%d', points[0].x as number);
    return createTooltip(data, theme, date);
  };
  return (
    !!data && (
      <Modal
        fullscreen
        open={true}
        onClose={() => selectDataItem(null)}
        className={`${styles['wrapper']} ${
          !data.lastPriceChangePercent
            ? styles['gray-back']
            : data.lastPriceChangePercent > 0
              ? styles['green-back']
              : styles['red-back']
        }`}
      >
        <HeaderDetails
          data={data}
          handleNavigateToTrade={() =>
            push(navigateToTechnicalAnalysis(data.instrumentIsin))
          }
        />
        <div className={styles.container_chart} ref={wrapper}>
          <LineChartByBackGroundStatus
            containerId="price-history-chart"
            series={series}
            loading={loading}
            noData={!loading && !historyData?.length}
            height={
              wrapper.current?.clientHeight
                ? wrapper.current.clientHeight - 70
                : '100%'
            }
            min={min}
            max={max}
            tooltipFormatter={(points) => detailsTooltipFormatter(points)}
          />
          <ChartFilter
            disabledDatePicker
            min={
              historyData?.length
                ? new Date(convertFromUnixToDateTime(historyData[0][0]))
                : null
            }
            max={
              historyData?.length
                ? new Date(
                    convertFromUnixToDateTime(
                      historyData[historyData.length - 1][0]
                    )
                  )
                : null
            }
            filter={filter}
            setFilter={setFilter}
            startDate={
              historyData?.length
                ? new Date(convertFromUnixToDateTime(historyData[0][0]))
                : null
            }
            lastDate={
              historyData?.length
                ? new Date(
                    convertFromUnixToDateTime(
                      historyData[historyData.length - 1][0]
                    )
                  )
                : null
            }
            ranges={[
              ChartRangeType.OneMonth,
              ChartRangeType.ThreeMonths,
              ChartRangeType.SixMonths,
              ChartRangeType.OneYear,
              ChartRangeType.All,
            ]}
          />
        </div>
      </Modal>
    )
  );
};

export default Details;
