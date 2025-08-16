import { AddSquare } from 'iconsax-react';
import context from 'modules/Fund/Compare/Context/CompareContext';
import FundCompareItem from 'modules/Fund/Shared/Components/FundCompareItem';
import styles from 'public/styles/app/fund/compare/list-funds-compare.module.scss';
import { ReactNode, useContext } from 'react';
import { useTranslation } from 'react-i18next';
const ListFundsCompare = ({ onClick }: { onClick: () => void }) => {
  const { t } = useTranslation();
  const ctx = useContext(context);
  const remainingFunds = Array.from(
    { length: 5 - (ctx?.fundsInfo.length ?? 0) },
    (_, index) => index
  );
  const placeholders: ReactNode[] = [];
  remainingFunds.forEach((item, index) => {
    placeholders.push(
      <div
        key={index}
        className={`${styles.fund_placeholder} ${index === 0 ? 'active' : ''}`}
        onClick={() => (index === 0 ? onClick?.() : undefined)}
        data-testid={index === 0 ? "added-fund-btn" : undefined}
      >
        <AddSquare
          size={24}
          color={index === 0 ? 'var(--blue)' : 'var(--border)'}
          stroke="1px"
        />
        {index === 0 ? t('chooseFund') : null}
      </div>
    );
  });
  return (
    <div id="funds" className={styles.wrapper} data-testid="list-selected-fund">
      <div className={styles.fund_items}>
        {ctx?.fundsInfo.map((item, idx) => (
          <FundCompareItem
            onRemove={() => ctx?.removeFund(item.nationalCode)}
            data={item}
            itemKey={idx}
            key={idx}
          />
        ))}
      </div>
      {placeholders}
    </div>
  );
};
export default ListFundsCompare;
