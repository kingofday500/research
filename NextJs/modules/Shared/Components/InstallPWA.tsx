import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "react-kod";
import styles from "../../../public/styles/app/shared/install-app.module.scss";
import usePWAInstall from './../Hooks/usePWAInstall';
import CloseIcon from "./Icons/ClosedIcon";
import InstallAppIcon from "./Icons/InstallAppIcon";
import SafariInstallPwa from "./SafariInstallPwa";


const InstallPWA = () => {
  const { canInstall, promptInstall, browser } = usePWAInstall();
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [showInstallOnSafari, setShowInstallOnSafari] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('installDismissed');
    if (!dismissed) {
      const delay = setTimeout(() => setVisible(true), 5000);
      return () => clearTimeout(delay);
    }
  }, []);

  const handleClose = () => {
    setVisible(false);
    sessionStorage.setItem('installDismissed', 'true'); 
  };

  if (!canInstall || !visible) return null;

  return (
    <>
      <div
        aria-label={`${t('install')} ${t('researchWebApp')}`}
        className={styles['install-app']}
      >
        <div className={styles.content}>
          <button
            className={styles.closeButton}
            onClick={handleClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <CloseIcon color="#fff" />
          </button>
          <InstallAppIcon />
          <div>
            <p>{t('researchWebApp')}</p>
          </div>
        </div>
        <Button
          className={styles['install-btn']}
          onClick={() => {
            browser === 'Safari'
              ? setShowInstallOnSafari(true)
              : promptInstall();
          }}
          variant="secondary"
        >
          {`${t('install')}`}
        </Button>
      </div>
      {showInstallOnSafari && (
        <SafariInstallPwa
          isOpen={showInstallOnSafari}
          setIsOpen={setShowInstallOnSafari}
        />
      )}
    </>
  );
};

export default InstallPWA;
