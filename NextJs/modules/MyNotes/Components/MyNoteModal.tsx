import { DataModal } from 'modules/MyNotes/Model';
import { SetStateAction } from 'react';
import { Modal } from 'react-kod';
import styles from 'public/styles/app/my-notes/index.module.scss';

const MyNoteModal = ({
  setDataEntry,
  toggleModal,
  statusModal,
  dataModal,
}: {
  setDataEntry: (value: SetStateAction<string>) => void;
  toggleModal: (
    value: SetStateAction<'more' | 'edit' | 'delete' | null>
  ) => void;
  statusModal: 'more' | 'edit' | 'delete';
  dataModal: DataModal;
}) => {
  return (
    <Modal
      className={styles.my_note_modal}
      onClose={() => {
        toggleModal(null);
        setDataEntry('');
      }}
      id="myNote-modal"
      open={!!statusModal}
      title={dataModal[statusModal]?.header}
      footer={dataModal[statusModal]?.footer}
    >
      {dataModal[statusModal]?.content}
    </Modal>
  );
};

export default MyNoteModal;
