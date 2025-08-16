import { navigateTo } from 'config/routes';
import CustomImage from 'modules/Shared/Components/CustomImage';
import Router from 'next/router';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import { toPersianDate } from 'helpers/utils/date';
import sharedContext from 'modules/Shared/Context';
import styles from 'public/styles/app/release-note/popup.module.scss';
import { useContext } from 'react';
import DetailsCard from './DetailsCard';
const ReleaseNoteModal = () => {
  const { lastReleaseNote, setLastReleaseNote } = useContext(sharedContext);
  const { t } = useTranslation();
  const handleOnOk = () => {
    Router.push(navigateTo.releaseNote);
    setLastReleaseNote(null);
  };
  return (
    <Modal
      open={!!lastReleaseNote}
      onClose={() => setLastReleaseNote(null)}
      title={`${t('newFeatureRelease')}  ${
        lastReleaseNote?.versionNumber ?? ''
      } - ${toPersianDate(lastReleaseNote?.publishDateTime ?? '') ?? ''}`}
      okText={t('viewAll')}
      className={styles.modal}
      onOk={handleOnOk}
    >
      <div className={`${styles.releasenote_popup} vertical-scroll-bar"`}>
        <div className={styles.popup_wrapper_banner}>
          <CustomImage
            quality={100}
            alt="what's new"
            src="/img/whatsNew.png"
            width={577}
            height={85}
          />
        </div>
        <div className={styles.popup_details}>
          {lastReleaseNote?.details.map((item) => <DetailsCard item={item} />)}
        </div>
      </div>
    </Modal>
  );
};

export default ReleaseNoteModal;
