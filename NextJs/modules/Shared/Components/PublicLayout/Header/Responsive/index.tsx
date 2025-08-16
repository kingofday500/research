import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { HambergerMenu, SearchNormal1, User } from 'iconsax-react';
import Container from 'modules/Shared/Components/Container';
import CustomLink from 'modules/Shared/Components/CustomLink';
import HandsFree from 'modules/Shared/Components/Icons/HandsFree';
import SearchIcon from 'modules/Shared/Components/Icons/SearchIcon';
import useActiveFooterMenu from 'modules/Shared/Hooks/PublicLayout/useActiveFooterMenu';
import useHeaderControl from 'modules/Shared/Hooks/PublicLayout/useHeaderControl';
import Image from 'next/image';
import styles from 'public/styles/app/public-layout/header/responsive.module.scss';
import { useTranslation } from 'react-i18next';
import { Button, Menu } from 'react-kod';
import UserModal from '../Mobile/UserModal';
import AuthActions from './AuthActions';

const Responsive = () => {
  const { t } = useTranslation();
  const {
    state,
    mainMenus,
    userMenus,
    isLogedIn,
    openSearchModal,
    toggleDrawer,
    handleUserMenuClick,
    headerStyleScrollHomePage,
    openChat,
    goftinoIsReady
  } = useHeaderControl();
  const activeFooterMenu = useActiveFooterMenu();
  if (activeFooterMenu === 'more') return null;
  return (
    <header
      className={mergeClass(styles.header, [
        headerStyleScrollHomePage,
        styles.headerScrollHomePage,
      ])}
      id="header"
    >
      <Container className={styles.container}>
        <Button
          id={styles.btnHamberger}
          className={mergeClass([!isLogedIn, styles.notificationBadge], "only-mobile")}
          onClick={(e) => {
            e.stopPropagation();
            toggleDrawer(true);
          }}
          variant="link"
          ariaLabel={t('toggle')}
        >
          <User className="only-mobile" size={24} />
        </Button>
        <nav>
          <CustomLink className="agah-logo" href={navigateTo.home}>
            <Image
              width={83}
              height={40}
              alt={t('agahBrokerage')}
              src={'/img/agah-logo.avif'}
            />
          </CustomLink>
          <Menu
            id={styles.desktopMenu}
            link={({ href, ...props }: { [key: string]: any }) => (
              <CustomLink href={href} prefetch={false} {...props} />
            )}
            items={mainMenus.map((x) => ({ ...x, icon: null }))}
            variant="horizontal"
            defaultSelectedKeys={state.activeMenuKeys}
          />
        </nav>
        <div id={styles.topActions}>
          {
            goftinoIsReady &&
            <Button
              className={mergeClass("only-mobile")}
              onClick={openChat}
              ariaLabel={t('chat')}
              variant="circle"
            >
              <HandsFree />
            </Button>
          }
          <Button
            variant="circle"
            ariaLabel={t('search')}
            onClick={() => openSearchModal()}
          >
            <SearchNormal1 className="only-desktop" size={18} />
            <SearchIcon className="only-mobile" size={24} role="img" />
          </Button>
          <AuthActions userMenus={userMenus} onClick={handleUserMenuClick} />
          <Button
            id={styles.btnHamberger}
            className={mergeClass([!isLogedIn, styles.notificationBadge], "only-desktop")}
            onClick={(e) => {
              e.stopPropagation();
              toggleDrawer(true);
            }}
            variant="link"
            ariaLabel={t('toggle')}
          >
            <HambergerMenu size={18} />
          </Button>
        </div>
      </Container>
      {state.drawerIsOpen && <UserModal onClose={() => toggleDrawer(false)} />}
    </header>
  );
};
export default Responsive;
