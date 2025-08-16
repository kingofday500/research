import { apiMaskAddresses } from 'config/api/addresses';
import { convertToPageUrl } from 'helpers/utils/string';
import { Note1 } from 'iconsax-react';
import { UserNoteType } from 'modules/MyNotes/Model';
import Context from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import dynamic from 'next/dynamic';
import {
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from 'react';
import UserNoteDeleteModal from './UserNoteDeleteModal';
import { convertToRealId } from 'helpers/utils/queryString';
const UserNoteModal = dynamic(() => import('./UserNoteModal'));

const UserNoteReview = ({
  id,
  title,
  userNote,
  setUserNote,
}: {
  id: string;
  title: string;
  setUserNote: Dispatch<SetStateAction<UserNoteType>>;
  userNote: UserNoteType;
}) => {
  const { auth } = useContext(Context);
  const [toggleModal, setToggleModal] = useState(false);
  const [toggleDeleteModal, setToggleDeleteModal] = useState(false);
  const [getNoteById] = useApi<UserNoteType>({
    isSso: true,
    onSuccess: (res) => {
      if (res) setUserNote(res);
    },
  });

  useEffect(() => {
    if (auth?.firstName) {
      getNoteById.get(`${apiMaskAddresses.note}/${id}`);
    }
  }, [auth]);
  const handleOpenDeleteModal = () => {
    setToggleModal(false);
    setToggleDeleteModal(true);
  };
  return (
    <>
      {userNote?.id && (
        <span
          onClick={() => userNote?.description && setToggleModal(true)}
          className="wrapper_note"
        >
          <Note1   color='var(--blue)'/>
        </span>
      )}
      {toggleModal ? (
        <UserNoteModal
          // id={id}
          handleOpenDeleteModal={handleOpenDeleteModal}
          setToggleModal={setToggleModal}
          setUserNote={setUserNote}
          title={title}
          toggleModal={toggleModal}
          userNote={userNote}
        />
      ) : null}
      {toggleDeleteModal ? (
        <UserNoteDeleteModal
          setToggleModal={setToggleModal}
          setToggleDeleteModal={setToggleDeleteModal}
          setUserNote={setUserNote}
          toggleModal={toggleDeleteModal}
          userNote={userNote}
        />
      ) : null}
    </>
  );
};

export default UserNoteReview;
