import { apiMaskAddresses } from 'config/api/addresses';
import VirualizedInfinitScrollList from 'modules/Shared/Components/VirualizedInfinitScrollList';
import styles from 'public/styles/app/my-notes/index.module.scss';
import { useState } from 'react';
import { ListNote } from '../Model';
import EditAndDeleteNote from './EditAndDeleteNote.mobile';
import EmptyNotes from './EmptyNotes';
import NoteItemMobile from './Shared/NoteCard.mobile';

const MyNotesMobile = ({
  initData,
}: {
  initData: { total: number; data: ListNote[] };
}) => {
  const [selectedNote, selectNote] = useState<ListNote | null>(null);

  return (
    <div className='only-mobile'>
      {selectedNote && (
        <EditAndDeleteNote
          openMainModal={Boolean(selectedNote)}
          closeMainModal={() => selectNote(null)}
          data={selectedNote}
        />
      )}
      <VirualizedInfinitScrollList<ListNote>
        initData={initData.data}
        className={styles.notes_virtualized}
        url={apiMaskAddresses.note}
        emptyList={<EmptyNotes />}
        isSso
        apiResponseMapper={(res) => res.data}
        pageSize={10}
        rowHeight={90}
        rowRenderer={(params) => {
          return (
            <NoteItemMobile
              key={params.index}
              data={params.rowData}
              style={params.style}
              onSelect={() => selectNote(params.rowData)}
            />
          );
        }}
      />
    </div>
  );
};

export default MyNotesMobile;
