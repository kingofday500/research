import { apiMaskAddresses } from 'config/api/addresses';
import DOMPurify from 'dompurify';
import { mergeClass } from 'helpers/utils/string';
import { Note1 } from 'iconsax-react';
import NotesDataEntry from 'modules/MyNotes/Components/Shared/NotesDataEntry';
import { UserNoteType } from 'modules/MyNotes/Model';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/shared/user-note-modal.module.scss';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-kod';
const UserNoteModal = ({
  toggleModal,
  setToggleModal,
  handleOpenDeleteModal,
  setUserNote,
  userNote,
  title,
}: {
  toggleModal: boolean;
  handleOpenDeleteModal: () => void;
  setToggleModal: Dispatch<SetStateAction<boolean>>;
  setUserNote: Dispatch<SetStateAction<UserNoteType>>;
  userNote: UserNoteType;
  title: string;
}) => {
  const { t } = useTranslation();
  // const { auth } = useContext(sharedContext);
  const [updateNote, loadingUpdateNote] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      if (res) {
        setToggleModal(false);
      }
    },
  });

  const handleDeleteNote = () => {
    handleOpenDeleteModal();
  };

  const handleUpdateNote = () => {
    updateNote.put(`${apiMaskAddresses.note}/${userNote?.id}`, {
      ...userNote,
      description: userNote?.description
        ? DOMPurify.sanitize(userNote?.description, {
            USE_PROFILES: { html: false },
          })
        : userNote?.description,
    } as UserNoteType);
  };

  const handleGetData = (value: string) => {
    setUserNote({ ...userNote, description: value } as UserNoteType);
  };

  return (
    <Modal
      onClose={() => setToggleModal(false)}
      id="myNote-modal"
      className={styles['usernote_modal']}
      title={
        <div className={mergeClass('header-avatar header-modal',styles.titleWrapper)}>
          <Note1 size={22} />
          <h4 className="hx">
            {t('note')} {t('for')} {title}
          </h4>
        </div>
      }
      open={toggleModal}
      footer={
        <div className={styles['footer_modal']}>
          <Button
            className={styles['first_btn']}
            loading={loadingUpdateNote}
            onClick={handleUpdateNote}
          >
            {t('save')}
          </Button>
          <Button
            className={styles['second_btn']}
            type="button"
            danger
            variant="secondary"
            // icon={<Note1 size={14} color="var(--red)" />}
            loading={loadingUpdateNote}
            onClick={handleDeleteNote}
          >
            {`${t('remove')}`}
          </Button>
        </div>
      }
    >
      <NotesDataEntry
        value={userNote?.description as string}
        handleGetDataEntry={handleGetData}
      />
    </Modal>
  );
};

export default UserNoteModal;
