import { substractDate } from 'helpers/utils/date';
import { ChartFilterProps, ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/market-overview/tradeValueHistoryModal.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import CombinationColumnLineChart from '../../../../Shared/Components/Charts/CombinationColumnLineChart';
import useTradeValue from '../../../Hooks/useTradeValue';
import ChartFilter from '../../Shared/ChartFilter';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
const TradeValueHistoryModal = ({
  onClose,
  open,
}: {
  onClose: () => void;
  open: boolean;
}) => {
  const { t } = useTranslation();
  const [loading, data] = useTradeValue();
  const prevYear = substractDate({ offset: 1, type: 'year' });

  const [filter, setFilter] = useState<ChartFilterProps>({
    dates: [prevYear, new Date()],
    range: ChartRangeType.OneYear,
  });
  let min = filter.dates[0]?.getTime();
  let max = filter.dates[1]?.getTime();
  const afterSetExtremes = (x: any) => {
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

  return (
    <div className={styles.wrapper}>
      <Modal
        fullscreen={!detectingIsMobile()}
        className={`${styles.tradeValueHistoryModal}`}
        id="trade-value-modal"
        open={open}
        title={
          <div className={styles.title}>
            {t('tradesValyeHistoryAndPrecedence')}
          </div>
        }
        onClose={onClose}
      >
        <CombinationColumnLineChart
          chartId="trades-value-chart"
          data={data}
          loading={loading}
          min={min}
          max={max}
          afterSetExtremes={afterSetExtremes}
        />
        <ChartFilter
          min={data?.length ? new Date(data?.[0].date) : null}
          max={data?.length ? new Date(data?.[data?.length - 1].date) : null}
          filter={filter}
          setFilter={setFilter}
          startDate={data?.length ? new Date(data[0].date) : null}
          lastDate={data?.length ? new Date(data[data?.length - 1].date) : null}
          ranges={
            detectingIsMobile()
              ? [
                  ChartRangeType.OneMonth,
                  ChartRangeType.ThreeMonths,
                  ChartRangeType.SixMonths,
                  ChartRangeType.OneYear,
                  ChartRangeType.All,
                ]
              : [
                  ChartRangeType.OneMonth,
                  ChartRangeType.SixMonths,
                  ChartRangeType.OneYear,
                  ChartRangeType.All,
                ]
          }
        />
      </Modal>
    </div>
  );
};

export default TradeValueHistoryModal;
