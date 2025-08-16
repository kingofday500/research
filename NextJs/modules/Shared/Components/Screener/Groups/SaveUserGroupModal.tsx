import { FolderAdd } from 'iconsax-react';
import useAddUserColumnGroups from 'modules/Shared/Hooks/Screener/useAddUserColumnGroup';
import { TGroup } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/screener/new-watchlist-modal.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Modal } from 'react-kod';
interface ISaveUserGroupModal {
  open: boolean;
  groups: TGroup[];
  onClose: () => void;
  afterAdding: (g: TGroup) => void;
}
const SaveUserGroupModal = ({
  open,
  groups,
  onClose,
  afterAdding,
}: ISaveUserGroupModal) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const { onSave, loading } = useAddUserColumnGroups(afterAdding);
  const handleChange = (e: any) => {
    setError('');
    if (e.target.value.length > 20) {
      e.stopPropagation();
      e.preventDefault();
    } else {
      setTitle(e.target.value);
    }
  };
  const saveTabs = () => {
    if (groups.some((x) => x.title === title)) {
      setError(t('duplicateTitle'));
      return;
    }
    onSave(title);
  };
  return (
    <Modal
      className={styles.saveModal}
      open={open}
      onClose={onClose}
      title={t('addNewWatchList')}
      titleIcon={<FolderAdd size={20} />}
      onOk={saveTabs}
      okText={t('create')}
      onOkLoading={loading}
      data-testid="newWatchList-modal"
    >
      <p>{t('pleaseEnterTabName')}</p>
      <Input
        hasError={!!error}
        placeholder={t('max20Characters')}
        onChange={handleChange}
        value={title}
        data-testid="newWatchList-input"
      />
      {!!error && <small className="red">{error}</small>}
    </Modal>
  );
};
export default SaveUserGroupModal;
