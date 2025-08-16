import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-kod';
import NoConnectionIcon from './Icons/NoConnectionIcon';

interface IOfflineModalProps {
  isOffline: boolean;
  onRetry: () => void;
}

const NoNetworkConnectionModal: React.FC<IOfflineModalProps> = ({
  isOffline,
  onRetry,
}) => {
  const { t } = useTranslation();
  return (
    <Modal open={isOffline}>
      <div
        style={{
          display: 'flex',
          width: '100%',
          zIndex: 99999999,
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          padding: '1rem',
        }}
      >
        <NoConnectionIcon />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <h2
            style={{
              fontSize: '16px',
              fontWeight: '700',
            }}
          >
            {t('noConnection')}
          </h2>
          <p>{t('checkConnection')}</p>
        </div>
        <Button
          style={{
            width: '7rem',
            height: '3rem',
            border: '1px solid rgba(0, 126, 229, 1)',
            color: 'rgba(0, 126, 229, 1)',
          }}
          onClick={onRetry}
          variant="ghost"
        >{`${t('retry')}`}</Button>
      </div>
    </Modal>
  );
};
export default NoNetworkConnectionModal;
