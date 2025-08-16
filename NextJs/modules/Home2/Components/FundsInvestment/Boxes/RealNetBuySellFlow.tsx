import { mergeClass } from 'helpers/utils/string';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import { useTranslation } from 'react-i18next';
import { Spinner, Tab, Tabs } from 'react-kod';
import styles from 'public/styles/app/home2/funds-investment.module.scss';
import InOutCashFlow from 'modules/Shared/Components/InOutCashFlow';
import { useContext } from 'react';
import { FundsInvestmentContext } from 'modules/Home2/Context/FundsInvestment';
export const RealNetBuySellFlow = ({ hovered }: { hovered: boolean }) => {
  const { t } = useTranslation();
  const { data, loading } = useContext(FundsInvestmentContext);
  return (
    <BoxFloating
      className={mergeClass(styles.realNetBuySellFlow, styles.box)}
      zIndex={4}
      //isChangePosition={hovered}
      top={hovered ? 365 : 370}
      right={hovered ? "15%" : "14%"}
      duration={18}
    >
      <label>{t('realNetBuySellFlow')}</label>
      {loading ? (
        <div className="center">
          <Spinner />
        </div>
      ) : (
        <Tabs variant='pill'>
          {data?.aggregationTrades?.map((tab) => (
            <Tab tabKey={tab.key} title={tab.title}>
              <InOutCashFlow
                id={`real-net-buy-sell-flow-${tab.key}`}
                height={117}
                mobileHeight={35}
                visibleXAxis={true}
                visibleYAxis={true}
                data={tab.data}
                numberWrapperClassName={styles.number}
              />
            </Tab>
          ))}
        </Tabs>
      )}
    </BoxFloating>
  );
};
