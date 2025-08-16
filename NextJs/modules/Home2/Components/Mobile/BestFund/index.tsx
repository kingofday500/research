import {
  mergeClass
} from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import styles from 'public/styles/app/home2/bestFunds/index.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import TopFundsModal from './TopFundsModal';

const BestFund = () => {
  const [isOpenModal, setToggleModal] = useState(false);
  const { t } = useTranslation();
  return (
    <>
      <div className={styles.wrapper} onClick={() => setToggleModal(true)}>
        <div className={mergeClass(styles.banner, 'banner')}>
          <div className={styles.content}>
            <div className={styles.title}>{t('theBestFunds')}</div>
            <div>
              <div className={styles.sub_title}>
                {`${t('funds')} ${t('stockType')} , ${t('fixedIncome')} ...`}
              </div>
              <div className={styles.viewing}>
                {t('viewing')}
                <ChevronLeftIcon size={16} color="var(--pics)" />
              </div>
            </div>
            <div className={styles.strong_box}>
              <CustomImage
                src={'/img/strongbox.avif'}
                width={105}
                height={100}
                alt="strongbox"
                priority
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
      {isOpenModal && (
        <TopFundsModal
          isOpen={isOpenModal}
          onClose={() => setToggleModal(false)}
        />
      )}
    </>
  );
};

export default BestFund;
