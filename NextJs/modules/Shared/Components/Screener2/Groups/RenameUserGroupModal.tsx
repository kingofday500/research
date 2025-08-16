import useUpdateUserColumnGroup from 'modules/Shared/Hooks/Screener2/useUpdateColumnGroup';
import { TGroup } from 'modules/Shared/Models/Screener2';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Modal } from 'react-kod';
import EditIcon from '../../Icons/EditIcon';

const RenameUserGroupModal = ({
  open,
  onClose,
  columnGroup,
  afterRename,
}: {
  open: boolean;
  onClose: () => void;
  columnGroup: TGroup;
  afterRename: (g: TGroup) => void;
}) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const { handeUpdate, loading } = useUpdateUserColumnGroup(afterRename);
  const handleChange = (e: any) => {
    if (e.target.value.length > 20) {
      e.stopPropagation();
      e.preventDefault();
    } else {
      setTitle(e.target.value);
    }
  };
  const updateTabs = () => {
    handeUpdate({
      ...columnGroup,
      title: title,
    });
  };
  return (
    <Modal
      className="save-modal"
      open={open}
      onClose={onClose}
      title={t('rename')}
      titleIcon={<EditIcon size={20} />}
      onOk={updateTabs}
      okText={t('save')}
      onOkLoading={loading}
      data-testid="change-name-modal"
    >
      <p>{t('pleaseEnterTabName')}</p>
      <Input
        placeholder={t('max20Characters')}
        onChange={handleChange}
        value={title}
      />
    </Modal>
  );
};
export default RenameUserGroupModal;
