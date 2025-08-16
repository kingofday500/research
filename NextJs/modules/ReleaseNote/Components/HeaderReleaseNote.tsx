// Other
import { useTranslation } from 'react-i18next';
// Components
import CustomImage from 'modules/Shared/Components/CustomImage';
import styles from 'public/styles/app/release-note/index.module.scss';

const HeaderReleaseNote = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.release_header}>
      <h1>{t('releaseNote')}</h1>
      <CustomImage
        className={styles.release_vector}
        layout="responsive"
        alt="release note"
        width={260}
        height={125}
        src="/img/vector-releaseNote.svg"
      />
    </div>
  );
};

export default HeaderReleaseNote;
