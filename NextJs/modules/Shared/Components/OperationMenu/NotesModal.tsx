import { apiMaskAddresses } from 'config/api/addresses';
import { convertToRealId } from 'helpers/utils/queryString';
import { Note1 } from 'iconsax-react';
import NotesDataEntry from 'modules/MyNotes/Components/Shared/NotesDataEntry';
import { UserNoteType } from 'modules/MyNotes/Model';
import useApi from 'modules/Shared/Hooks/useApi';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-kod';
import DOMPurify from 'dompurify';
import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/note-modal.module.scss';

const NotesModal = ({
  id,
  title,
  toggleModal,
  setToggleModal,
  entityType,
  userNote,
  setUserNote,
}: {
  id: string;
  title: string;
  toggleModal: boolean;
  setToggleModal: Dispatch<SetStateAction<boolean>>;
  setUserNote: Dispatch<SetStateAction<UserNoteType>>;
  userNote: UserNoteType;
  entityType: 'stock' | 'fund' | 'industry';
}) => {
  const { t } = useTranslation();
  const [addNote, loadingAddNote, result] = useApi<number>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      const isSuccess = res; //Other than the number 0
      if (isSuccess) {
        setToggleModal(false);
        setUserNote({ ...userNote, id: res } as UserNoteType);
      }
    },
  });
  const handleAddNote = () => {
    if (id) {
      const userNoteObject = {
        ...userNote,
        entityId: id,
        entityType: entityType === 'stock' ? 2 : entityType === 'fund' ? 1 : 3, //stock or fund,
      } as UserNoteType;
      setUserNote(userNoteObject);
      addNote.post(apiMaskAddresses.note, userNoteObject);
    }
  };

  const [updateNote, loadingUpdateNote, resultUpdateNote] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      if (res) {
        setToggleModal(false);
      }
    },
  });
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
  const handleCloseModal = () => {
    setToggleModal(false);
  };
  return (
    <Modal
    className={styles.noteModal}
      onClose={handleCloseModal}
      id="myNote-modal"
      title={
        <div
          className={mergeClass('header-modal edit-header', styles.noteTitle)}
        >
          <Note1 size={22} />
          <span>
            <h4 className="hx">
              {t('note')} {t('for')} {title}
            </h4>
          </span>
        </div>
      }
      open={toggleModal}
      footer={
        <Button
          className={styles.noteButton}
          loading={loadingAddNote || loadingUpdateNote}
          onClick={() => (userNote?.id ? handleUpdateNote() : handleAddNote())}
        >
          {userNote?.id ? t('edit') : t('save')}
        </Button>
      }
    >
      <NotesDataEntry
        value={userNote?.description as string}
        handleGetDataEntry={(value) =>
          setUserNote({ ...userNote, description: value } as UserNoteType)
        }
      />
    </Modal>
  );
};

export default NotesModal;
