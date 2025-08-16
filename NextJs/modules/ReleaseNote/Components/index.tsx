import { apiMaskAddresses } from 'config/api/addresses';
import CustomInfiniteScroll from 'modules/Shared/Components/InfiniteScroll/CustomInfiniteScroll';
import InfiniteStatus from 'modules/Shared/Components/InfiniteScroll/InfiniteStatus';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import styles from 'public/styles/app/release-note/index.module.scss';
import { Accordion, Panel } from 'react-kod';
import ReleaseNoteResponse, { ReleaseNoteList } from '../models';
import DetailsCard from './DetailsCard';
import HeaderReleaseNote from './HeaderReleaseNote';
import Summary from './Summary';
const ReleaseNote = ({ data }: { data: ReleaseNoteResponse }) => {
  return (
    <PageWrapper>
      <HeaderReleaseNote />
      <section className={`page ${styles.release_note}`}>
        <CustomInfiniteScroll<ReleaseNoteList>
          apiAddress={apiMaskAddresses.releaseNoteList}
          initData={data?.data!}
          total={data?.total!}
        >
          {({
            isLoading,
            items,
            setRefElement,
            isLastPage,
            handleFetchNewPage,
            isError,
            notCase,
            pageNumber,
          }) => (
            <>
              <Accordion>
                {items?.map(
                  ({ versionNumber, publishDateTime, details }, index) => (
                    <Panel
                      key={index}
                      panelKey={index}
                      innerRef={setRefElement}
                      header={
                        <Summary
                          publishDateTime={publishDateTime}
                          versionNumber={versionNumber}
                        />
                      }
                    >
                      {details?.map((item, index) => (
                        <DetailsCard key={index} item={item} />
                      ))}
                    </Panel>
                  )
                )}
              </Accordion>
              <InfiniteStatus
                isError={isError}
                isLoading={isLoading}
                isLastPage={isLastPage}
                notCase={notCase}
                handleFetchNewPage={handleFetchNewPage}
                pageNumber={pageNumber}
              />
            </>
          )}
        </CustomInfiniteScroll>
      </section>
    </PageWrapper>
  );
};

export default ReleaseNote;
