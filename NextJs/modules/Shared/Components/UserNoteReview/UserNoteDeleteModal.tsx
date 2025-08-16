import { apiMaskAddresses } from 'config/api/addresses';
import { mergeClass } from 'helpers/utils/string';
import { Trash } from 'iconsax-react';
import { descriptionConstant } from 'modules/MyNotes/Constant';
import { UserNoteType } from 'modules/MyNotes/Model';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/shared/user-note-modal.module.scss';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-kod';

const UserNoteDeleteModal = ({
  toggleModal,
  setToggleModal,
  setToggleDeleteModal,
  setUserNote,
  userNote,
}: {
  toggleModal: boolean;
  setToggleModal: Dispatch<SetStateAction<boolean>>;
  setToggleDeleteModal: Dispatch<SetStateAction<boolean>>;
  setUserNote: Dispatch<SetStateAction<UserNoteType>>;
  userNote: UserNoteType;
}) => {
  const { t } = useTranslation();

  const [deleteNote] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      if (res) {
        setUserNote(null);
      }
    },
  });
  const handleDeleteNote = () => {
    deleteNote.delete(`${apiMaskAddresses.note}/${userNote?.id}`);
    setToggleDeleteModal(false);
  };

  return (
    <Modal
      onClose={() => setToggleDeleteModal(false)}
      id="delete-modal"
      className={styles['usernote_modal']}
      title={
        <div className={mergeClass('header-avatar header-modal',styles.titleWrapper)}>
          <Trash size={22} color="var(--red)" />
          <span>
            {t('delete')} {t('note')}
          </span>
        </div>
      }
      open={toggleModal}
      footer={
        <div className={styles['footer_modal']}>
          <Button className={styles['first_btn']} onClick={handleDeleteNote}>
            {t('yes')}
          </Button>
          <Button
            className={styles['second_btn']}
            onClick={() => (setToggleDeleteModal(false), setToggleModal(true))}
            danger
            variant="secondary"
          >
            {t('no')}
          </Button>
        </div>
      }
    >
      <span>{descriptionConstant.confirmDelete}</span>
    </Modal>
  );
};

export default UserNoteDeleteModal;
