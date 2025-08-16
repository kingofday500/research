import { navigateTo } from 'config/routes';
import { Eye, Flash, StatusUp } from 'iconsax-react';
import styles from 'public/styles/app/home2/screener.module.scss';
import { useTranslation } from 'react-i18next';
import ShapeLinearGradientFundScreener from '../ShapeLinearGradientFundScreener';
import ScreenerCard from './ScreenerCard';
import Container from 'modules/Shared/Components/Container';

const Screener = () => {
  const { t } = useTranslation();

  const screenerList = [
    {
      icon: <Flash color="var(--blue)" variant="Bold" />,
      title: `${t('watch')} ${t('etfFunds')}`,
      description: 'نمایش قیمت، بازدهی و عملکرد لحظه‌ای صندوق‌های ETF در بازار',
      textLink: `${t('watch')} ${t('etf')} (ETF)`,
      href: navigateTo.fundScreenerEtf,
    },
    {
      icon: <StatusUp color="var(--blue)" variant="Bold" />,
      title: `${t('watch')} ${t('fund')} ${t('mutual')}`,
      description: 'مرجع لحظه‌ای اطلاعات قیمت، NAV و صندوق‌های صدور و ابطال',
      textLink: `${t('watch')} ${t('mutual')}`,
      href: navigateTo.fundScreener,
    },
  ];

  return (
    <Container className={`${styles.wrapper} only-desktop`}>
      <div className={styles.title}>
        <div className={styles.bgTitle}>
          <ShapeLinearGradientFundScreener />
        </div>
        <Eye variant="Bold" size={48} color="var(--blue)" />
        <p className={styles.title}>{t('fundScreener')}</p>
      </div>
      <div className={styles.wrapperCard}>
        {screenerList.map((item, index) => (
          <ScreenerCard data={item} key={index} />
        ))}
      </div>
    </Container>
  );
};

export default Screener;
