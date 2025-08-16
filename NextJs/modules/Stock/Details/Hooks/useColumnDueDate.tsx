// hooks/useOptionDueDateColumns.ts
import { thousondSeparator } from 'helpers/utils/string';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import OptionStatus from 'modules/Stock/Details/Components/Option/DueDate/OptionStatusType';
import styles from 'public/styles/app/stock/details/option-due-date.module.scss';

export function useDueDateColumns() {
  return [
    {
      title: 'buyOption',
      key: 'buyTitle',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <div className={styles.callOptionCell}>{item.buyTitle}</div>
      ),
    },
    {
      title: 'lastPriceAndPercent',
      key: 'buyLastPriceChangePercent',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <div className={styles.lastPriceCell}>
          <RedGreenText value={item.buyLastPriceChangePercent}>
            (
            {thousondSeparator(item.buyLastPriceChangePercent, { suffix: '%' })}
            )
          </RedGreenText>
          <div>{item.buyLastPrice}</div>
        </div>
      ),
    },
    {
      title: 'status',
      key: 'buyStatus',
      headClassName: `${styles.columnHead}`,
      render: (key: string, item: any) => (
        <div>
          <OptionStatus type={item.buyStatus} />
        </div>
      ),
    },
    {
      title: 'tradesValue',
      key: 'buyTransactionValue',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <ManageNumber
          type='bigNum'
          value={item.buyTransactionValue}
        />
      ),
    },
    {
      title: 'openInterest',
      key: 'buyOpenPosition',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <ManageNumber
          type='bigNum'
          value={item.buyOpenPosition}
        />
      ),
    },
    {
      title: 'priceApplied',
      key: 'strikePrice',
      headClassName: `center ${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <div className={styles.strikePriceCell}>
          <ManageNumber
            type='bigNum'
            value={item.strikePrice}
          />
        </div>
      ),
    },
    {
      title: 'openInterest',
      key: 'sellOpenPosition',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <ManageNumber
          type='bigNum'
          value={item.sellOpenPosition}
        />
      ),
    },
    {
      title: 'tradesValue',
      key: 'sellTransactionValue',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <ManageNumber
          type='bigNum'
          value={item.sellTransactionValue}
        />
      ),
    },
    {
      title: 'status',
      key: 'sellStatus',
      headClassName: `${styles.columnHead}`,
      render: (key: string, item: any) => (
        <div>
          <OptionStatus type={item.sellStatus} />
        </div>
      ),
    },
    {
      title: 'lastPriceAndPercent',
      key: 'sellLastPriceChangePercent',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <div className={styles.lastPriceCell}>
          <ManageNumber type='number' value={item.sellLastPriceChangePercent} option={{ suffix: '%' }} redGreenColor />
          <div>{item.sellLastPrice}</div>
        </div>
      ),
    },
    {
      title: 'sellOption',
      key: 'sellTitle',
      headClassName: `${styles.columnHead}`,
      sortable: true,
      render: (key: string, item: any) => (
        <div className={styles.putOptionCell}>{item.sellTitle}</div>
      ),
    },
  ];
}
