import config from 'config';
import { ArrowLeft2 } from 'iconsax-react';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import NumericWithRedSuffix from 'modules/Shared/Components/Screener/Cells/NumericWithRedSuffix';
import PriceAndPercent from 'modules/Shared/Components/Screener/Cells/PriceAndPercent';
import { IIVirtualizedInfinitScrollTableColumn } from 'modules/Shared/Components/VirtualizedInfinitScrollTable';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import DateCell from '../Components/SymbolTradeHistoryModal/DateCell';

const useTradeHistoryConfig = () => {
  const { t } = useTranslation();
  const columns = useMemo<IIVirtualizedInfinitScrollTableColumn[]>(() => {
    if (window.outerWidth > config.breakpoints.xl) {
      return [
        {
          field: 'dateTime',
          label: t('date'),
          minWidth: 200,
          width: (w) => 16.66 * w,
          cellRenderer: (data, selectedIndex) => (
            <DateCell
              value={data.rowData.dateTime}
              isSelected={data.rowIndex === selectedIndex}
            />
          ),
        },
        {
          field: 'quantity',
          label: t('tradesVolume'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <NumericWithRedSuffix
              value={data.rowData.quantity}
              refSuffix={
                data.rowData.isSuspicious ? `  ${t('suspicious')} ` : undefined
              }
            />
          ),
        },
        {
          field: 'tradedCapital',
          label: t('tradesValue'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <ManageNumber
              type="bigNum"
              tooltipPrefix={t('baseCurrency')}
              value={data.rowData.tradedCapital}
            />
          ),
        },
        {
          field: 'tradedCount',
          label: t('tradesCount'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <ManageNumber
              type="bigNum"
              value={data.rowData.tradedCount}
              tooltipPrefix={t('baseCurrency')}
            />
          ),
        },
        {
          field: 'last',
          label: t('lastPriceAndPercent'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <PriceAndPercent
              recordId="0"
              value={data.rowData.lastPrice}
              percent={data.rowData.lastPriceChangePercent}
            />
          ),
        },
        {
          field: 'close',
          label: t('closePriceAndPercent'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <PriceAndPercent
              recordId="0"
              value={data.rowData.closePrice}
              percent={data.rowData.closePriceChangePercent}
            />
          ),
        },
      ];
    } else {
      return [
        {
          field: 'dateTime',
          label: t('date'),
          minWidth: 80,
          width: (w) => 16.66 * w,
          cellRenderer: (data, selectedIndex) => (
            <DateCell
              value={data.rowData.dateTime}
              isSelected={data.rowIndex === selectedIndex}
            />
          ),
        },
        {
          field: 'quantity',
          label: t('volume'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <NumericWithRedSuffix
              value={data.rowData.quantity}
              refSuffix={data.rowData.suspiciousValue}
            />
          ),
        },
        {
          field: 'tradedCapital',
          label: t('value'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <ManageNumber
              type="bigNum"
              tooltipPrefix={t('baseCurrency')}
              value={data.rowData.tradedCapital}
            />
          ),
        },
        {
          field: 'tradedCount',
          label: t('count'),
          minWidth: 80,
          width: (w) => 16.6 * w,
          cellRenderer: (data) => (
            <span className="center justify-between">
              <ManageNumber
                type="bigNum"
                value={data.rowData.tradedCount}
                tooltipPrefix={t('baseCurrency')}
              />{' '}
              <ArrowLeft2 size={12} />
            </span>
          ),
        },
      ];
    }
  }, []);
  return columns;
};
export default useTradeHistoryConfig;
