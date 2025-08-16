import { mergeClass } from 'helpers/utils/string';
import { useContext } from 'react';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import InvestmentFundsCard from 'modules/Shared/Components/InvestmentFundsCard';
import styles from 'public/styles/app/home2/funds-investment.module.scss';
import { FundsInvestmentContext } from 'modules/Home2/Context/FundsInvestment';
import { Spinner } from 'react-kod';
import { useTranslation } from 'react-i18next';
export const InvestmentsFundsBox = ({ hovered }: { hovered: boolean }) => {
  const ctx = useContext(FundsInvestmentContext);
  const { t } = useTranslation();
  return (
    <BoxFloating
      className={mergeClass(styles.investmentFundsBox, styles.box)}
      zIndex={2}
      //isChangePosition={hovered}
      top={hovered ? 370 : 340}
      right={hovered ? 'calc(15% + 605px)' : 'calc(14% + 335px)'}
      duration={14}
    >
      <label className={styles.label}>{t('InvestmentFunds')}</label>
      {ctx?.loading ? (
        <div className="center">
          <Spinner />
        </div>
      ) : (
        <InvestmentFundsCard
          data={ctx.data?.sarmayeGozari?.filter((_, idx) => idx < 6) ?? []}
        />
      )}
    </BoxFloating>
  );
};
