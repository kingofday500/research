import config from 'config';
import addreses from 'config/api/addresses';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import useApi from 'modules/Shared/Hooks/useApi';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { IChartingLibraryWidget } from 'public/static/charting_library/charting_library';
import styles from 'public/styles/app/tools/technical-analysis.module.scss';
import { useEffect, useState } from 'react';
import useOnHeaderReady from '../hooks/useOnHeaderReady';
import { TTradingViewContent } from '../model';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
const TVChartContainer = dynamic(
  () => import('modules/Shared/Components/TVChartContainer'),
  { ssr: false }
);
const SaveModal = dynamic(() => import('./SaveContentModal'));
const DeleteModal = dynamic(() => import('./DeleteContentModal'));
const TradingView = () => {
  const router = useRouter();
  const [tvWidget, setTVWidget] = useState<IChartingLibraryWidget | null>(null);
  const [, , sharedContent] = useApi<TTradingViewContent>({
    autoGetUrl: router.query.contentId
      ? `${addreses.userTradingviewGetSharedContent}?contentId=${router.query.contentId}`
      : '',
  });
  const {
    saveModalIsOpen,
    isin,
    contentToDelete,
    afterDelete,
    onHeaderReady,
    afterAdd,
    toggleSaveModal,
    setContentToDelete,
  } = useOnHeaderReady();
  useEffect(() => {
    if (!tvWidget || !router.query.studytype || !router.query.studyparams)
      return;
    try {
      const studyType = router.query.studytype as string;
      let params = JSON.parse(router.query.studyparams as string);
      tvWidget.activeChart().createStudy(studyType, false, false, params);
    } catch (err) {
      console.log(err);
    }
  }, [tvWidget, router.query.type]);
  useEffect(() => {
    if (!tvWidget || !sharedContent) return;
    try {
      tvWidget.load(JSON.parse(sharedContent.content));
    } catch (err) {
      console.log(err);
    }
  }, [tvWidget, sharedContent]);
  return (
    <PageWrapper id={styles.tradingView}>
      {isin !== config.defaultSymbol && <AuthOverlay />}
      <TVChartContainer
        onReady={(w) => setTVWidget(w)}
        onHeaderReady={onHeaderReady}
        symbol={isin}
        disabledFeatures={['header_saveload']}
        className={styles.tvContainer}
      />
      {saveModalIsOpen && (
        <SaveModal
          afterAdd={afterAdd}
          isin={isin}
          tvWidget={tvWidget}
          onClose={() => toggleSaveModal(false)}
        />
      )}
      {contentToDelete && (
        <DeleteModal
          id={contentToDelete.contentId}
          afterDelete={afterDelete}
          name={contentToDelete.name}
          onClose={() => setContentToDelete(null)}
        />
      )}
    </PageWrapper>
  );
};
export default TradingView;
