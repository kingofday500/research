import { thousondSeparator } from 'helpers/utils/string';
import ProgressTable, {
  ColumnProgressTable,
} from 'modules/Shared/Components/ProgressTable';
import { BestLimitResponse, QuoteType } from 'modules/Shared/Models';
import styles from 'public/styles/app/shared/best-limits.module.scss';
import { useTranslation } from 'react-i18next';
import useTransformBestLimitsData from '../Hooks/useTransformBestLimitData';
import BestLimitTotalByLiveData from './BestLimitTotalByLiveData';
import EmptyList from './EmptyList';
const BestLimits = ({
  data,
  instrumentIsin,
  heightRow,
}: {
  data: BestLimitResponse & {
    highPriceThreshold?: number;
    lowPriceThreshold?: number;
  };
  instrumentIsin: string;
  heightRow?: number;
}) => {
  const { t } = useTranslation();

  const buyColumns: ColumnProgressTable<QuoteType>[] = [
    {
      key: 'price',
      label: t('price'),
      render: (row) => thousondSeparator(row.price),
    },
    {
      key: 'quantity',
      label: t('buyQuantity'),
      render: (row) => (
        <span style={{ color: row.disable ? 'inherit' : 'var(--text)' }}>
          {thousondSeparator(row.quantity)}
        </span>
      ),
    },
    {
      key: 'count',
      label: t('count'),
      render: (row) => (
        <span
          style={{
            fontWeight: 400,
            color: row.disable ? 'inherit' : 'var(--text)',
          }}
        >
          {thousondSeparator(row.count)}
        </span>
      ),
    },
  ];
  const sellColumns: ColumnProgressTable<QuoteType>[] = [
    {
      key: 'price',
      label: t('price'),
      render: (row) => thousondSeparator(row.price),
    },
    {
      key: 'quantity',
      label: t('sellQuantity'),
      render: (row) => (
        <span style={{ color: row.disable ? 'inherit' : 'var(--text)' }}>
          {thousondSeparator(row.quantity)}
        </span>
      ),
    },
    {
      key: 'count',
      label: t('count'),
      render: (row) => (
        <span
          style={{
            fontWeight: 400,
            color: row.disable ? 'inherit' : 'var(--text)',
          }}
        >
          {thousondSeparator(row.count)}
        </span>
      ),
    },
  ];
  const transformBestLimits = useTransformBestLimitsData(
    instrumentIsin,
    data.bestLimits,
    data.highPriceThreshold,
    data.lowPriceThreshold
  );

  return (
    <div className={styles.wrapper}>
      {transformBestLimits?.buyData.length > 0 ||
      transformBestLimits?.sellData.length > 0 ? (
        <>
          <BestLimitTotalByLiveData
            data={data.bestLimitTotal}
            instrumentIsin={instrumentIsin}
          />
          <ProgressTable<QuoteType>
            dataAndColumns={[
              {
                column: buyColumns,
                data: transformBestLimits.buyData,
              },
              {
                column: sellColumns,
                data: transformBestLimits.sellData,
              },
            ]}
          />
        </>
      ) : (
        <div className={styles.wrapper_table_progress_noData}>
          <EmptyList />
        </div>
      )}
    </div>
  );
};

export default BestLimits;
