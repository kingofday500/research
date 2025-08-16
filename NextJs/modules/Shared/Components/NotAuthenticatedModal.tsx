import { navigateToSignIn } from 'config/routes';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import { AuthModal } from '../Models/Auth';
import styles from 'public/styles/app/shared/not-authenticated-modal.module.scss';
import { Login } from 'iconsax-react';
const NotAuthenticatedModal = (
  props: AuthModal & { setAuthInfo: Dispatch<SetStateAction<AuthModal>> }
) => {
  const { t } = useTranslation();

  const goToAuth = () => {
    props.setAuthInfo({
      isOpen: false,
    });
    props.onConfirm?.();
    navigateToSignIn();
  };
  const close = () => {
    props.setAuthInfo({
      isOpen: false,
    });
    props.onClose?.();
  };
  return (
    <Modal
      className={styles.authModal}
      open={props.isOpen}
      onOk={goToAuth}
      okText={t('signin')}
      onCancel={close}
      cancelText={t('cancel')}
      onClose={close}
      title={t('loginToSystem')}
      titleIcon={<Login />}
    >
      <p>{t('loginToSystemForUsingSection')}</p>
    </Modal>
  );
};
export default NotAuthenticatedModal;
