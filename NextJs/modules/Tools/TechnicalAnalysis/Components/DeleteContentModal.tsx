import addreses from 'config/api/addresses';
import TrashIcon from 'modules/Shared/Components/Icons/TrashIcon';
import useApi from 'modules/Shared/Hooks/useApi';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
const DeleteContentModal = ({
  id,
  name,
  afterDelete,
  onClose,
}: {
  id: number;
  name: string;
  afterDelete: () => void;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const [remove, loading] = useApi<boolean>({
    onSuccess: (ok) => {
      if (ok) afterDelete();
    },
    isSso: true,
  });
  const onConfirmRemove = useCallback(() => {
    remove.delete(`${addreses.userTradingviewDeleteContent}?contentId=${id}`);
  }, [id]);
  return (
    <Modal
      className="delete-tv-content-modal"
      open={true}
      onClose={onClose}
      title={t('remove')}
      titleIcon={<TrashIcon size={20} color={'var(--red)'} />}
      onOk={onConfirmRemove}
      okText={t('yes')}
      onCancel={onClose}
      cancelText={t('no')}
      onOkLoading={loading}
    >
      <p>{t('areYouSureToRemove', { value: name })}</p>
    </Modal>
  );
};
export default DeleteContentModal;
