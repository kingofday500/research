import Gone from 'modules/Gone';
import { ReactNode } from 'react';
import styles from 'public/styles/app/error-page.module.scss';
import Image from 'next/image';
import ErrorImage from 'public/img/error500.svg';
import { Trans, useTranslation } from 'react-i18next';
import { Button } from 'react-kod';

const REMOVED_PERMANENTLY_STATUS = 410;
interface ISSRWrapperProps {
  isOk: boolean;
  statusCode?: number;
  children: ReactNode;
}
export const SSRWrapper = (props: ISSRWrapperProps) => {
  const { t } = useTranslation();
  const retry = () => {
    window.location.reload();
  };
  if (props.isOk) return props.children;
  else if (props.statusCode === REMOVED_PERMANENTLY_STATUS) return <Gone />;
  else return (
    <div className={styles.error_page} id="error-500">
      <h2>500</h2>
      <Image width={117} height={150} alt="Error Image" src={ErrorImage} />
      <div className="bold">{t('disconnectedFromServer')}</div>
      <p>
        <Trans i18nKey="errorDescription"></Trans>
      </p>
      <div>
        <Button onClick={retry}>{t('retry')}</Button>
      </div>
    </div>
  );
};
