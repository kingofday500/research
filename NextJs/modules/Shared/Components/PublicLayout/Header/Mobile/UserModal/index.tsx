import layoutData from "config/api/realData/layoutData.json";
import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { ArrowRight, LogoutCurve, Moon, Notepad2 } from 'iconsax-react';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import UserProfileIcon from 'modules/Shared/Components/Icons/UserProfileIcon';
import LinkButton from 'modules/Shared/Components/LinkButton';
import SharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import pkg from 'package.json';
import styles from 'public/styles/app/public-layout/header/user-modal/index.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-kod';
import NotLoggedInUser from './NotLoggedInUser';

interface IUserModalProps {
  onClose: () => void;
}
const UserModal = (props: IUserModalProps) => {
  const { push } = useRouter();
  const { auth, theme, logout, setTheme } =
    useContext(SharedContext);
  const getImageUrlForTheme = (url: string) => {
    if (theme === 'light') return url;
    const arr = url.split('.');
    return `${arr[0]}-black.${arr[1]}`;
  };
  const handleLogout = async () => {
    await logout();
    props.onClose();
  };
  const { t } = useTranslation();
  return (
    <Modal
      open
      onClose={props.onClose}
      hideCloseButton
      fullscreen
      className={styles.modal}
    >
      {(() => {
        if (auth) {
          return (
            <section className={mergeClass(styles.logedInUserModal, "only-mobile")}>
              <div className={styles.header}>
                <Button variant="ghost" onClick={props.onClose}>
                  <ArrowRight size={24} />
                </Button>
              </div>
              <ul className={styles.hoverBg}>
                <li className={styles.profile}>
                  <UserProfileIcon />
                  <strong>{`${auth.firstName} ${auth.lastName}`}</strong>
                </li>
                <li className={styles.actions}>
                  <Button
                    variant="ghost"
                    className={`${styles.action} ${styles.notesBtn}`}
                    onClick={() => push(navigateTo.myNotes)}
                  >
                    <span className={styles.iconWrapper}>
                      <span className={styles.icon}>
                        <Notepad2 size={18} color="var(--bg)" />
                      </span>
                      {t('myNotes')}
                    </span>
                    <ChevronLeftIcon />
                  </Button>
                  <div className={styles.divider}></div>
                  <Button
                    variant="ghost"
                    className={`${styles.action} ${styles.themeBtn}`}
                    onClick={setTheme}
                  >
                    <span className={styles.iconWrapper}>
                      <span className={styles.icon}>
                        <Moon size={18} color="var(--bg)" />
                      </span>
                      {t(
                        theme === 'dark'
                          ? 'lightBachgroundColor'
                          : 'darkBachgroundColor'
                      )}
                    </span>
                    <ChevronLeftIcon />
                  </Button>
                </li>
                <li className={styles.socials}>
                  {layoutData?.companyInfo?.socials?.map((item, idx) => {
                    return (
                      <LinkButton
                        key={idx}
                        ariaLabel={item.name}
                        variant="square"
                        href={item.url ?? ''}
                      >
                        <CustomImage
                          src={getImageUrlForTheme(item.icon)}
                          width={19}
                          height={20}
                          alt={item.name}
                        />
                        {/* {getSocialMediaIcon(item.key)} */}
                      </LinkButton>
                    );
                  })}
                </li>
                <li className={styles.logout}>
                  <Button
                    variant="ghost"
                    className={`${styles.action} ${styles.logoutBtn}`}
                    onClick={handleLogout}
                  >
                    <span className={styles.iconWrapper}>
                      <span className={styles.icon}>
                        <LogoutCurve size={18} color="var(--bg)" />
                      </span>
                      {t('exit')}
                    </span>
                  </Button>
                </li>
                <li className={styles.version}>
                  <span>
                    {t('version')} {pkg.version}
                  </span>
                </li>
              </ul>
            </section>
          );
        } else {
          return <NotLoggedInUser onCloseModal={props.onClose} />;
        }
      })()}
    </Modal>
  );
};
export default UserModal;
