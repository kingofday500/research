import { FC, useEffect, useState } from 'react';
import routes from 'config/routes';
import Image from 'next/image';
import { useRouter } from 'next/router';
import NotFoundImage from 'public/img/error404.svg';
import styles from 'public/styles/app/error-page.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
const THERE_IS_AT_LEAST_ONE_VALUE = 1;
const NotFound: FC = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [hasWindowHistory, toggleHasWindowHistory] = useState(false);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.history &&
      window.history.length > THERE_IS_AT_LEAST_ONE_VALUE
    ) {
      toggleHasWindowHistory(true);
    }
  }, []);

  return (
    <div className={styles.error_page} id="not-found">
      <h2>404</h2>
      <Image
        width={239}
        height={130}
        alt="Error 404 Image"
        src={NotFoundImage}
      />
      <div>{t('pageNotFound')}</div>
      {hasWindowHistory ? (
        <Button variant="link" onClick={() => router.back()}>
          {t('goToPreviousPage')}
        </Button>
      ) : null}
      <div>
        <Button onClick={() => router.push(`/${routes.home}`)}>
          {t('goToHome')}
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
