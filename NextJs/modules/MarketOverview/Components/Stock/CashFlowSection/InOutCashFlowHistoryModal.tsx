import { StockChart } from 'highcharts';
import AggregateOrDailyColumnChart from 'modules/Shared/Components/Charts/AggregateOrDailyColumnChart';
import { ChartFilterProps, ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/market-overview/inout-cashflow-history-modal.module.scss';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import useInOutCashFlowHistory from '../../../Hooks/useInOutCashFlowHistory';
import ChartFilter from '../../Shared/ChartFilter';
import { convertDateTimeToFaDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';

const InOutCashFlowHistoryModal = ({
  onClose,
  open,
}: {
  onClose: () => void;
  open: boolean;
}) => {
  const { t } = useTranslation();

  const chartRef = useRef<StockChart | null>(null);
  const updatingChart = useRef<boolean>(false);
  const { loading, data, filter, setFilter } = useInOutCashFlowHistory();
  const afterSetExtremes = (x: any) => {
    if (updatingChart.current) {
      updatingChart.current = false;
      return;
    }

    setFilter((s) => {
      let min = s.dates[0]?.getTime();
      let max = s.dates[1]?.getTime();
      if (
        (min && Math.abs(min - x.min) > 3600000) ||
        (max && Math.abs(max - x.max) > 3600000)
      )
        return {
          range: null,
          dates: [
            x.min ? new Date(x.min) : null,
            x.max ? new Date(x.max) : null,
          ],
        };
      else return s;
    });
  };
  const handleChangeFilter = (newFilter: ChartFilterProps) => {
    updatingChart.current = true;
    setFilter({
      range: newFilter.range,
      dates: [newFilter.dates[0], newFilter.dates[1]],
    });
    chartRef.current?.xAxis[0].setExtremes(
      newFilter.dates[0]?.getTime(),
      newFilter.dates[1]?.getTime()
    );
  };
  return (
    <div className={styles.wrapper}>
      <Modal
        fullscreen={!detectingIsMobile()}
        className={`${styles.inOutCashflowHistoryModal}`}
        id="in-out-cashflow-modal"
        open={open}
        title={
          <div className={styles.title}>{`${t('history')} ${t(
            'realCashFlow'
          )}`}</div>
        }
        onClose={onClose}
      >
        <AggregateOrDailyColumnChart
          height={detectingIsMobile() ? '40dvh' : '60dvh'}
          data={data}
          chartId={'real-cashflow-trend-chart'}
          inputSelectPopupTargetId="in-out-cashflow-modal-content"
          loading={loading}
          afterSetExtremes={afterSetExtremes}
          onChartReady={(chart) => (chartRef.current = chart)}
          showAll={filter.range === ChartRangeType.All}
          min={filter.dates[0]?.getTime()}
          max={filter.dates[1]?.getTime()}
        />
        <ChartFilter
          min={data?.length ? new Date(data?.[0].date) : null}
          max={data?.length ? new Date(data?.[data?.length - 1].date) : null}
          filter={filter}
          setFilter={(f) => handleChangeFilter(f as ChartFilterProps)}
          lastDate={
            data?.length ? new Date(data?.[data.length - 1].date) : null
          }
          startDate={data?.length ? new Date(data?.[0].date) : null}
        />
      </Modal>
    </div>
  );
};

export default InOutCashFlowHistoryModal;
