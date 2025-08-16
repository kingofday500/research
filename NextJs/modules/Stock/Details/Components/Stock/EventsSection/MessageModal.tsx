import { mergeClass } from 'helpers/utils/string';
import { StockMessages } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/stock/details/supervisor_message.module.scss';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';

const MessageModal = ({
  modalState,
  setModalState,
}: {
  modalState: { isOpen: boolean; data: StockMessages | null };
  setModalState: Dispatch<
    SetStateAction<{
      isOpen: boolean;
      data: StockMessages | null;
    }>
  >;
}) => {
  const { t } = useTranslation();
  return (
    <Modal
      fullScreenIcon
      key={modalState.data?.isin}
      className={mergeClass(
        styles['message-modal'],
        `modal-${modalState.data?.isin}`
      )}
      title={t('supervisorMessage')}
      open={modalState.isOpen}
      onClose={() => setModalState({ isOpen: false, data: null })}
    >
      <div className={styles['modal-description']}>
        {modalState.data?.description}
      </div>
    </Modal>
  );
};

export default MessageModal;
