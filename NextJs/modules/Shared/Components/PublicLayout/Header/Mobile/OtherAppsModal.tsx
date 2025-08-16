import apps from 'config/api/realData/agahApps.json';
import CustomImage from 'modules/Shared/Components/CustomImage';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import styles from 'public/styles/app/public-layout/header/agah-apps.module.scss';

interface IOtherAppsModal {
  onClose: () => void;
}
const OtherAppsModal = ({ onClose }: IOtherAppsModal) => {
  const { t } = useTranslation();
  return (
    <Modal
      title={t('agahServices')}
      open={true}
      footer={null}
      onClose={onClose}
      className={styles.otherAppsModal}
    >
      {apps.map((app) => (
        <a href={app.url}>
          <CustomImage
            unoptimized
            src={app.logo}
            width={30}
            height={30}
            alt={app.name}
          />
          <figcaption>{app.name}</figcaption>
        </a>
      ))}
    </Modal>
  );
};
export default OtherAppsModal;
