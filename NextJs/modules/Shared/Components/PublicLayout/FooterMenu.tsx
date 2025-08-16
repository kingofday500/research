import routes, { navigateTo } from 'config/routes';
import { ArchiveBox, Candle, Graph } from 'iconsax-react';
import styles from 'public/styles/app/public-layout/footer-menu.module.scss';
import { useTranslation } from 'react-i18next';
import CustomLink from '../CustomLink';
import AgahIcon from '../Icons/AgahIcon';
import MoreRoute from './MoreRoute.mobile';
import useActiveFooterMenu from 'modules/Shared/Hooks/PublicLayout/useActiveFooterMenu';
const FooterMenu = () => {
  const { t } = useTranslation();
  const activeMenu = useActiveFooterMenu();
  if (activeMenu === 'more') return null;
  return (
    <div className={styles.footerMenu}>
      <svg
        className={styles.middleCurve}
        width="106"
        height="25"
        viewBox="0 0 106 25"
        fill="var(--bg)"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_14259_9165)">
          <rect width="106" height="25" fill="none" />
          <g clipPath="url(#clip1_14259_9165)">
            <path
              d="M0.129883 25.5197C2.76635 24.7892 5.33264 23.7083 7.83879 22.3973C12.1393 20.1556 16.3396 17.2334 20.5901 14.2711C20.9911 13.9909 21.4021 13.7107 21.803 13.4204C31.1861 6.90541 40.9199 0.500488 53.0196 0.500488C65.8711 0.500488 75.204 6.90541 84.2362 13.4204C84.557 13.6506 84.8778 13.8808 85.1985 14.111C91.7646 18.8446 98.2606 23.5282 105.869 25.5197"
              fill="var(--background)"
            />
            <path
              d="M0.129883 25.5197C2.76635 24.7892 5.33264 23.7083 7.83879 22.3973C12.1393 20.1556 16.3396 17.2334 20.5901 14.2711C20.9911 13.9909 21.4021 13.7107 21.803 13.4204C31.1861 6.90541 40.9199 0.500488 53.0196 0.500488C65.8711 0.500488 75.204 6.90541 84.2362 13.4204C84.557 13.6506 84.8778 13.8808 85.1985 14.111C91.7646 18.8446 98.2606 23.5282 105.869 25.5197"
              stroke="var(--border)"
            />
          </g>
        </g>
      </svg>
      <nav className={styles.content}>
        <CustomLink
          className={`${styles.item} ${activeMenu === routes.marketOverview ? styles.active : ''}`}
          href={navigateTo.marketOverview}
        >
          <Candle
            size={24}
            variant={activeMenu === routes.marketOverview ? 'Bold' : 'Linear'}
          />
          {t('marketOverview')}
        </CustomLink>
        <CustomLink
          className={`${styles.item} ${activeMenu === routes.fundScreener ? styles.active : ''}`}
          href={navigateTo.fundScreener}
        >
          <ArchiveBox
            variant={activeMenu === routes.fundScreener ? 'Bold' : 'Linear'}
            size={24}
          />
          {t('fund')}
        </CustomLink>
        <CustomLink
          className={`${styles.homeItem} ${styles.item} ${activeMenu === 'home' ? styles.active : ''}`}
          href={navigateTo.home}
        >
          <AgahIcon isActive={activeMenu === 'home'} />
          {activeMenu === 'home' && (
            <>
              <span className={styles.placeHolder}>&nbsp;</span>
              <span>{t('home')}</span>
            </>
          )}
        </CustomLink>
        <CustomLink
          className={`${styles.item} ${activeMenu === routes.stockScreener ? styles.active : ''}`}
          href={navigateTo.stockScreener}
        >
          <Graph
            variant={activeMenu === routes.stockScreener ? 'Bold' : 'Linear'}
            size={24}
          />
          {t('stock')}
        </CustomLink>
        <MoreRoute />
      </nav>
    </div>
  );
};
export default FooterMenu;
