import ChevronDownIcon from 'modules/Shared/Components/Icons/ChevronDownIcon';
import ChevronUpIcon from 'modules/Shared/Components/Icons/ChevronUpIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import OptionStatus from 'modules/Stock/Details/Components/Option/DueDate/OptionStatusType';
import { IOptionDueDateDetails } from 'modules/Stock/Details/Models/OptionDueDate';
import styles from 'public/styles/app/stock/details/option-due-date.module.scss';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Row, Spinner } from 'react-kod';

const DueDateItemsMobile = ({
  optionData,
  loading,
}: {
  optionData: IOptionDueDateDetails[];
  loading: boolean;
}) => {
  const { t } = useTranslation();

  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const [sortedData, setSortedData] =
    useState<IOptionDueDateDetails[]>(optionData);

  const handleSortByStrikePrice = () => {
    const sorted = [...sortedData].sort((a, b) => {
      if (sortDirection === 'desc') {
        return a.strikePrice - b.strikePrice;
      } else {
        return b.strikePrice - a.strikePrice;
      }
    });

    setSortedData(sorted);
    setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
  };

  useEffect(() => {
    setSortedData(optionData);
  }, [optionData]);

  return (
    <div>
      <div className={styles.strikePriceHead} onClick={handleSortByStrikePrice}>
        {t('priceApplied')}
        {sortDirection === 'asc' ? <ChevronDownIcon /> : <ChevronUpIcon />}
      </div>
      {loading && <Spinner />}

      {!loading && sortedData ? (
        sortedData.map((item) => (
          <Row key={item.buyTitle} className={styles.dueDateItems}>
            <div className={styles.optionTitle}>
              <div className={styles.callOptionCell}>{item.buyTitle}</div>
              <div className={styles.lastPriceCell}>
                <ManageNumber type='number' value={item.buyLastPriceChangePercent} redGreenColor option={{ suffix: "(%", prefix: ")" }} />
                <div>{item.buyLastPrice}</div>
              </div>
            </div>
            <div className={styles.strikePriceCell}>
              <div className={styles.strikePriceCell}>
                <ManageNumber
                  type='bigNum'
                  option={{
                    suffix: t('queueValueBuy'),
                  }}
                  value={item.strikePrice}
                // options={{ inheritColor: true, disablePrefix: true }}
                />
              </div>
              <OptionStatus type={item.buyStatus} />
            </div>
            <div className={styles.optionTitle}>
              <div className={styles.putOptionCell}>{item.sellTitle}</div>
              <div className={styles.lastPriceCell}>
                <ManageNumber type='number' value={item.sellLastPriceChangePercent} redGreenColor option={{ suffix: "(%", prefix: ")" }} />
                <div>{item.sellLastPrice}</div>
              </div>
            </div>
          </Row>
        ))
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default DueDateItemsMobile;
