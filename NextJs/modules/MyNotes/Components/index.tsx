import { apiMaskAddresses } from 'config/api/addresses';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomInfiniteScroll from 'modules/Shared/Components/InfiniteScroll/CustomInfiniteScroll';
import InfiniteStatus from 'modules/Shared/Components/InfiniteScroll/InfiniteStatus';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import SharedContext from 'modules/Shared/Context';
import styles from 'public/styles/app/my-notes/index.module.scss';
import { useContext, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ListNote } from '../Model';
import MyNotesMobile from './content.mobile';
import EmptyNotes from './EmptyNotes';
import NoteCard from './Shared/NotesCard';
import useApi from 'modules/Shared/Hooks/useApi';
import { Spinner } from 'react-kod';
import { mergeClass } from 'helpers/utils/string';
import { NeedsLogin } from 'modules/Shared/Components/NeedsLogin';

const MyNotes = () => {
  const { t } = useTranslation();
  const { auth, authenticating } = useContext(SharedContext);
  const [notes, loading, res] = useApi<{
    data: { total: number; data: ListNote[] };
  }>({
    autoGetUrl: apiMaskAddresses.note,
    isSso: true,
  });
  useLayoutEffect(() => {
    if (auth) {
      notes.get(apiMaskAddresses.note);
    }
  }, []);
  return (
    <PageWrapper
      className={mergeClass('page', styles.myNotes, [
        authenticating || loading,
        styles.loading,
      ])}
    >
      {(authenticating || loading) && <Spinner />}
      {!authenticating && !auth && <NeedsLogin />}
      {res?.data && !loading && !authenticating && (
        <>
          <MyNotesMobile initData={res?.data!} />
          <div className="only-desktop">
            <div className={styles.header}>
              <CustomImage
                src="/img/notes.png"
                width={118}
                height={100}
                alt="notes"
              />
              <h1>{t('myNotes')}</h1>
            </div>
            <CustomInfiniteScroll<ListNote>
              apiAddress={apiMaskAddresses.note}
              initData={res.data?.data}
              total={res.data?.total}
              useApiOptions={{ isSso: true }}
            >
              {({
                isLoading,
                items,
                setItems,
                setRefElement,
                isLastPage,
                handleFetchNewPage,
                isError,
                notCase,
                pageNumber,
              }) => (
                <>
                  <div className={styles.wrapper_list}>
                    {items?.map((item, index) => (
                      <div
                        className={styles.wrapper_card_note}
                        key={item.id}
                        ref={setRefElement}
                      >
                        <NoteCard data={item} setItems={setItems} />
                      </div>
                    ))}
                  </div>
                  <InfiniteStatus
                    isError={isError}
                    isLoading={isLoading}
                    isLastPage={isLastPage}
                    EmptyComponent={
                      <div className="center w-100">
                        <EmptyNotes />
                      </div>
                    }
                    notCase={notCase}
                    pageNumber={pageNumber}
                    handleFetchNewPage={handleFetchNewPage}
                  />
                </>
              )}
            </CustomInfiniteScroll>
          </div>
        </>
      )}
    </PageWrapper>
  );
};

export default MyNotes;
