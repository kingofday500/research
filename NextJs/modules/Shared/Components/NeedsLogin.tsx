import { navigateToSignIn } from 'config/routes';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import styles from 'public/styles/app/shared/needsLogin.module.scss';
export const NeedsLogin = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.needsLogin}>
      <h2>{t('pleaseLoginFirst')}</h2>
      <h3>401</h3>
      <Button onClick={() => navigateToSignIn()}>{t('loginToSystem')}</Button>
    </div>
  );
};
