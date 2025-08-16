import { User } from 'iconsax-react';
import sharedContext from 'modules/Shared/Context';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/public-layout/header/mobile.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import CustomImage from '../../../CustomImage';
import useActiveFooterMenu from 'modules/Shared/Hooks/PublicLayout/useActiveFooterMenu';
import CustomLink from 'modules/Shared/Components/CustomLink';
import { navigateTo } from 'config/routes';
import useIsBodyScrolled from 'modules/Shared/Hooks/useIsBodyScrolled';
import SearchIcon from 'modules/Shared/Components/Icons/SearchIcon';
  /* deprecate */

const UserModal = dynamic(() => import('./UserModal'), {
  ssr: false,
});
const Mobile = () => {
  const { t } = useTranslation();
  const { toggleSearchModal } = useContext(sharedContext);
  const [isUserModalOpen, toggleUserModal] = useState(false);
  const activeFooterMenu = useActiveFooterMenu();
  const isBodyScrolled = useIsBodyScrolled();
  if (activeFooterMenu === 'more') return null;
  return (
    <>
      <header
        className={`${styles.mobileHeader} ${isBodyScrolled ? styles.withShadow : ''}`}
      >
        <section className={styles.top}>
          <CustomLink href={navigateTo.home}>
            <CustomImage
              width={83}
              height={40}
              src={'/img/agah-logo.avif'}
              alt={t('agahBrokerage')}
              priority
              loading="eager"
            />
          </CustomLink>
          <div className={styles.iconWrapper}>
            <Button
              variant="ghost"
              ariaLabel="search-icon"
              onClick={() => toggleSearchModal(true)}
            >
              <SearchIcon size={24} role="img" />
            </Button>
            <Button
              variant="ghost"
              ariaLabel={t('user')}
              onClick={() => toggleUserModal(true)}
            >
              <User size={24} />
            </Button>
          </div>
        </section>
      </header>
      {/* <form
        className={styles.search}
        role="button"
        aria-label={t('search')}
        onClick={() => toggleSearchModal(true)}
      >
        <SearchInput
          value={''}
          onFocus={() => toggleSearchModal(true)}
          iconSize={20}
          placeholder={t('search')}
        />
      </form> */}
      {!!isUserModalOpen && (
        <UserModal onClose={() => toggleUserModal(false)} />
      )}
    </>
  );
};
export default Mobile;
