import routes from 'config/routes';
import Image from 'next/image';
import { useRouter } from 'next/router';
import GoneImage from 'public/img/error410.png';
import styles from 'public/styles/app/error-page.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
const Gone = () => {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <div className={styles.error_page} id="not-found">
      <h2>410</h2>
      <Image
        width={160}
        height={208.03}
        alt="Error 410 Image"
        src={GoneImage}
      />
      <div>{t('pageIsGone')}</div>
      <div>
        <Button onClick={() => router.push(`/${routes.home}`)}>
          {t('goToHome')}
        </Button>
      </div>
    </div>
  );
};
export default Gone;
