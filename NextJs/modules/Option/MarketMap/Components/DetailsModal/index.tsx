import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { createTooltip } from 'helpers/utils/tooltip';
import { dateFormat } from 'highcharts';
import LineChartByBackGroundStatus from 'modules/Shared/Components/Charts/LineChartByBackGroundStatus';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/option/market-map/details-modal.module.scss';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import { TDataItem } from '../../Models';
import HeaderDetails from './HeaderDetails';

const Details = ({
  data,
  selectDataItem,
}: {
  data: TDataItem;
  selectDataItem: (data: TDataItem | null) => void;
}) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const { theme } = useContext(sharedContext);
  const { t } = useTranslation();

  //const prevYear = substractDate({ offset: 1, type: 'year' });
  // const [filter, setFilter] = useState<ChartFilterProps>({
  //   dates: [prevYear, new Date()],
  //   range: ChartRangeType.OneYear,
  // });

  // const min = useMemo(() => filter.dates[0]?.getTime(), [filter]);
  // const max = useMemo(() => filter.dates[1]?.getTime(), [filter]);

  const [_, loading, historyData] = useApi<[number, number][]>({
    autoGetUrl: `${apiMaskAddresses.optionMarketMapClosingPriceHistory}?isin=${data.instrumentIsin}`,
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
        />
        <div className={styles.container_chart} ref={wrapper}>
          <LineChartByBackGroundStatus
            containerId="price-history-chart"
            series={series}
            loading={loading}
            noData={!loading && !historyData?.length}
            height={wrapper.current?.clientHeight}
            // min={min}
            // max={max}
            tooltipFormatter={(points) => detailsTooltipFormatter(points)}
          />
          {/* <ChartFilter
            disabledDatePicker
            modalId="details-modal"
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
          /> */}
        </div>
      </Modal>
    )
  );
};

export default Details;
