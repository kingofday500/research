import type { NextPageContext } from 'next';
import Image from 'next/image';
import ErrorImage from 'public/img/error500.svg';
import styles from 'public/styles/app/error-page.module.scss';
import { Trans, useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
//import * as Sentry from '@sentry/nextjs';
//import Error from "next/error";
const REMOVED_PERMANENTLY_STATUS = 410;
const NOT_FOUND_STATUS = 404;
function Error({ statusCode }: { statusCode: number }) {
  const { t } = useTranslation();
  const retry = () => {
    window.location.reload();
  };
  switch (statusCode) {
    case REMOVED_PERMANENTLY_STATUS:
      return <span>${REMOVED_PERMANENTLY_STATUS} error</span>;
    default:
      return (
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
        // <p>
        //     {statusCode
        //         ? `An error ${statusCode} occurred on server`
        //         : 'An error occurred on client'}
        // </p>
      );
  }
}

Error.getInitialProps = (ctx: NextPageContext) => {
  const statusCode = ctx.res
    ? ctx.res.statusCode
    : ctx.err
      ? ctx.err.statusCode
      : NOT_FOUND_STATUS;
  console.log('error page', ctx);
  return { statusCode, message: '' };
};

export default Error;
