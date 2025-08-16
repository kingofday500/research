import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-kod';
import styles from '../../../public/styles/app/shared/safari-install-app.module.scss';
import LogoWithTitle from './Icons/LogoWithTitle';
import SafariPwaIcon from './Icons/SafariPwaIcon';

const SafariInstallPwa = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const { t } = useTranslation();

  return (
    <Modal fullscreen hideCloseButton open={isOpen}>
      <div className={styles.safariInstall}>
        <LogoWithTitle />
        <p>{t('installPWaSafari')}</p>
        <SafariPwaIcon />
        <Button
          onClick={() => setIsOpen(false)}
          variant="solid"
          size="large"
        >{`${t('iUnderstand')}`}</Button>
      </div>
    </Modal>
  );
};

export default SafariInstallPwa;
