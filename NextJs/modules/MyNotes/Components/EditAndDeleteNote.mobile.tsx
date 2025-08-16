import { apiMaskAddresses } from 'config/api/addresses';
import { Note1 } from 'iconsax-react';
import NotesDataEntry from 'modules/MyNotes/Components/Shared/NotesDataEntry';
import { ListNote } from 'modules/MyNotes/Model';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/my-notes/edit-delete-note.mobile.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Col, Modal, Row, useToast } from 'react-kod';
import DOMPurify from 'dompurify';

const EditAndDeleteNote = ({
  data,
  openMainModal,
  closeMainModal,
}: {
  data: ListNote;
  openMainModal: boolean;
  closeMainModal: () => void;
}) => {
  const { t } = useTranslation();
  const [showDeleteNote, setShowDeleteNote] = useState(false);
  const [dataEntry, setDataEntry] = useState<string>(data.description);
  const toast = useToast();

  const [updateNote, loadingUpdateNote] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      if (res) {
        toast.success({
          message: t('updated', { item: t('note') }),
          duration: 3000,
        });
        // setItems((prev) => {
        //   const updatedItems = prev.map((item) => {
        //     if (item.id === data.id) {
        //       return { ...item, description: dataEntry || '' };
        //     }
        //     return item;
        //   });
        //   return updatedItems;
        // });
        // setDataEntry('');
      }
    },
  });
  const [deleteNote, loadingDeleteNote] = useApi<boolean>({
    checkAuth: true,
    isSso: true,
    onSuccess: (res) => {
      if (res) {
        closeMainModal();
        // setItems((prev) => prev.filter((item) => item.id !== data.id));
        toast.success({
          message: t('deleted', { item: t('note') }),
          duration: 3000,
        });
      }
    },
  });

  const handleUpdateNote = () => {
    updateNote.put(`${apiMaskAddresses.note}/${data.id}`, {
      entityId: data.entityId,
      description: DOMPurify.sanitize(dataEntry, {
        USE_PROFILES: { html: false },
      }),
      entityType: data.entityType,
      id: data.id,
    });
  };
  const handleDeleteNote = () => {
    deleteNote.delete(`${apiMaskAddresses.note}/${data.id}`);
  };

  return (
    <Modal
      open={openMainModal}
      onClose={closeMainModal}
      title={
        <div className={styles.noteWrapper}>
          <Note1 />
          {showDeleteNote
            ? `${t('delete')} ${t('note')}`
            : `${t('edit')} ${t('note')} ${t('for')} ${data.title}`}
        </div>
      }
    >
      <div className={styles.container}>
        <div className={styles.wrapper}>
          {showDeleteNote ? (
            <p className={styles.content}>
              {t('areYouSureToRemove', { value: t('note') })}
            </p>
          ) : (
            <NotesDataEntry
              value={dataEntry}
              handleGetDataEntry={(value) => setDataEntry(value)}
            />
          )}
        </div>
        <div className={styles.operation}>
          {showDeleteNote ? (
            <Row gutter={10}>
              <Col className=" xs-16 sm-16">
                <Button
                  size="large"
                  loading={loadingDeleteNote}
                  onClick={handleDeleteNote}
                >
                  {t('yes')}
                </Button>
              </Col>
              <Col className=" xs-8 sm-8">
                <Button
                  danger
                  size="large"
                  variant="secondary"
                  onClick={() => setShowDeleteNote((prev) => !prev)}
                >
                  {t('no')}
                </Button>
              </Col>
            </Row>
          ) : (
            <Row gutter={10}>
              <Col className=" xs-18 sm-18">
                <Button
                  size="large"
                  loading={loadingUpdateNote}
                  onClick={handleUpdateNote}
                >
                  {t('edit')}
                </Button>
              </Col>
              <Col className=" xs-6 sm-6">
                <Button
                  danger
                  size="large"
                  variant="secondary"
                  onClick={() => setShowDeleteNote((prev) => !prev)}
                >
                  {t('delete')}
                </Button>
              </Col>
            </Row>
          )}
        </div>
      </div>
    </Modal>
  );
};
export default EditAndDeleteNote;
