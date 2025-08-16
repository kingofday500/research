import { useContext } from 'react';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import styles from 'public/styles/app/home2/main/bourseIndex.module.scss';
import { useTranslation } from 'react-i18next';
import { Chart } from './chart';
import { LastState } from './LastState';
import { MobileLastState } from './MobileLastState';
import HomeContext from "../../../Context";
export const BourseIndex = () => {
  const { t } = useTranslation();
  const homeCtx =useContext(HomeContext)
  return (
    <div className={styles.bourseIndex}>
      <section className={styles.heading}>
        <span>{t('bourseIndex')}</span>      
        {!!homeCtx?.bourseIndexToday && <LastState />}
        <ChevronLeftIcon className="only-mobile" />
      </section>
      {!!homeCtx?.bourseIndexToday && <MobileLastState />}
      <Chart />
    </div>
  );
};
