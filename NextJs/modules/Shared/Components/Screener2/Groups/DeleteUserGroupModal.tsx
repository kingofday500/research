import useDeleteUserColumnGroup from 'modules/Shared/Hooks/Screener2/useDeleteUserColumnGroup';
import { TGroup } from 'modules/Shared/Models/Screener2';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import TrashIcon from '../../Icons/TrashIcon';
const DeleteUserGroupModal = ({
  open,
  onClose,
  columnGroup,
  afterDelete,
}: {
  open: boolean;
  onClose: () => void;
  columnGroup: TGroup;
  afterDelete: (id: string) => void;
}) => {
  const { t } = useTranslation();
  const { onDelete, loading } = useDeleteUserColumnGroup(afterDelete);
  return (
    <Modal
      className="save-modal"
      open={open}
      onClose={onClose}
      title={t('removeTab')}
      titleIcon={<TrashIcon size={20} color={'var(--red)'} />}
      onOk={() => onDelete(columnGroup.id.toString())}
      okText={t('yes')}
      onCancel={onClose}
      cancelText={t('no')}
      onOkLoading={loading}
      data-testid="delete-watchList-modal"
    >
      <p>{t('deleteTabModalDescription', { value: columnGroup.title })}</p>
    </Modal>
  );
};
export default DeleteUserGroupModal;
