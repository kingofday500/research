import { Note1 } from 'iconsax-react';
import { UserNoteType } from 'modules/MyNotes/Model';
import sharedContext from 'modules/Shared/Context';
import dynamic from 'next/dynamic';
import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SingleMenu, TSingleMenuItem } from 'react-kod';
import KebabMenuIcon from '../Icons/KebabMenuIcon';
//import SingleMenu, { MenuItem } from '../SingleMenu';
const NotesModal = dynamic(() => import('./NotesModal'));

const OperationMenu = ({
  id,
  title,
  entityType,
  moreMenuItem = [],
  userNote,
  setUserNote,
}: {
  id: string;
  title: string;
  entityType: 'stock' | 'fund' | 'industry';
  moreMenuItem?: TSingleMenuItem[];
  userNote: UserNoteType;
  setUserNote: Dispatch<SetStateAction<UserNoteType>>;
}) => {
  const { t } = useTranslation();
  const { auth, setAuthModalInfo } = useContext(sharedContext);
  const [toggleModal, setToggleModal] = useState(false);
  const action = [
    {
      key: '0',
      label: t('note'),
      icon: <Note1 size={18} />,
    },
    ...moreMenuItem,
  ];
  const handleOnClick = (key: string) => {
    if (key == '0') {
      auth
        ? setToggleModal(true)
        : setAuthModalInfo({
            isOpen: true,
          });
    }
  };

  return (
    <div>
      <SingleMenu
        ariaLabel="more-menu-icon"
        openOnClick
        items={action as any}
        anchor={<KebabMenuIcon />}
        onClick={(key) => handleOnClick(key)}
      />
      {toggleModal ? (
        <NotesModal
          userNote={userNote}
          setUserNote={setUserNote}
          entityType={entityType}
          id={id}
          setToggleModal={setToggleModal}
          title={title}
          toggleModal={toggleModal}
        />
      ) : null}
    </div>
  );
};

export default OperationMenu;
