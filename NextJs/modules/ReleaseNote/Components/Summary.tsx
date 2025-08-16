// Other
import { toPersianDate } from 'helpers/utils/date';
import { useTranslation } from 'react-i18next';
import styles from 'public/styles/app/release-note/index.module.scss';

type props = {
  versionNumber: string | null;
  publishDateTime: string | null;
};

const Summary = ({ versionNumber, publishDateTime }: props) => {
  const { t } = useTranslation();
  return (
    <div className={styles.release_note_summary}>
      <h2>
        {t('version')} {versionNumber}
      </h2>
      <span> {toPersianDate(publishDateTime)}</span>
    </div>
  );
};

export default Summary;
