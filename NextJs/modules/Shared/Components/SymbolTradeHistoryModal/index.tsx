import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import VirtualizedTable from 'modules/Shared/Components/VirtualizedInfinitScrollTable';
import useTradeHistoryConfig from 'modules/Shared/Hooks/useTradeHistoryConfig';
import { TradeHistoryItem } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/shared/trade-history-modal/index.module.scss';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Modal } from 'react-kod';
import DateRange from '../DateRange';
import CollapsedRow from './CollapsedRow';
import MobileCollapsedRow from './MobileCollapsedRow';
interface ITradeHistoryModal {
  instrumentIsin: string;
  onClose: () => void;
  symbol: string;
  address: string;
}
const TradeHistoryModal = (props: ITradeHistoryModal) => {
  const { t } = useTranslation();
  const columns = useTradeHistoryConfig();
  const [title, setTitle] = useState(`${t('tradeHistory')} ${props.symbol}`);
  const [dates, onDateChange] = useState<[Date | null, Date | null]>([
    null,
    null,
  ]);
  const params = useMemo(
    () => ({
      isin: props.instrumentIsin,
      symbol: props.symbol,
      from: dates[0]
        ? `${dates[0].getFullYear()}-${dates[0].getMonth() + 1}-${dates[0].getDate()}`
        : '',
      to: dates[1]
        ? `${dates[1].getFullYear()}-${dates[1].getMonth() + 1}-${dates[1].getDate()}`
        : '',
    }),
    [dates, props.instrumentIsin, props.symbol]
  );
  const onSelect = () => {
    if (detectingIsMobile())
      setTitle((title) =>
        title ? '' : `${t('tradeHistory')} ${props.symbol}`
      );
  };
  return (
    <Modal
      title={title}
      open={true}
      onClose={props.onClose}
      fullscreen={true}
      id={styles.tradeHistoryModal}
      className={!title ? styles.withoutTitle : undefined}
    >
      <Container
        style={
          detectingIsMobile() ? { minHeight: title ? '81.7dvh' : '90dvh' } : undefined
        }
      >
        {((detectingIsMobile() && title) || !detectingIsMobile()) && (
          <DateRange
            className={styles.filters}
            onChange={onDateChange}
            values={dates}
            isInModal={true}
            showDatePickerSiebar={detectingIsMobile() ? false : true}
          />
        )}

        <VirtualizedTable<TradeHistoryItem>
          className={styles.table}
          columns={columns}
          pageSize={20}
          rowHeight={48}
          collapsedRowHeigth={182}
          url={props.address}
          params={params}
          collapsedComponent={detectingIsMobile() ? MobileCollapsedRow : CollapsedRow}
          mobileSizeCollapsedRowHeigth={290}
          onRowClick={onSelect}
        />
      </Container>
    </Modal>
  );
};
export default TradeHistoryModal;
