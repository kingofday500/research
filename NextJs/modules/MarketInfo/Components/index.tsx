import { navigateTo } from 'config/routes';
import CustomAgGrid2 from 'modules/Shared/Components/CustomAgGrid2';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import SymbolLiveDataContext from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useSocketRoom from 'modules/Shared/Hooks/useSocketRoom';
import { rooms } from 'modules/Shared/Models/WebSocket';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/market-info/market-info.module.scss';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, TabButtons } from 'react-kod';
import useConfig from '../Hooks/useConfig';
import useControl from '../Hooks/useControl';
import useData from '../Hooks/useData';
import MarketMapContext from '../context';
import { ObjectTabsEnum, TMarketInfoPage } from '../models';
import BotRecords from './BotRecords';
import CategoryTabs from './CategoryTabs';
const ComingSoon = dynamic(
  () => import('modules/Shared/Components/ComingSoon')
);
const MarketInfo = ({ ssrData }: { ssrData: TMarketInfoPage }) => {
  const { t } = useTranslation();

  const {
    defaultColDef,
    tabs,
    initialColumns,
    defaultObjectTab,
    defaultCategoryTab,
    gridApi,
    effect_on_index_tab,
    onGridReady,
    onSortChanged,
  } = useConfig();
  const {
    activeObjectTab,
    isComingSoonOpen,
    activeCategoryTab,
    onGridScroll,
    setActiveObjectTab,
    setActiveCategoryTab,
    onSelectFundType,
    onSelectQueueType,
    onSelectOptionType,
    isExternalFilterPresent,
    doesExternalFilterPass,
    toggleComingSoon,
  } = useControl({
    gridApi,
    initialColumns,
    defaultObjectTab,
    defaultCategoryTab,
    tabs,
  });
  const { loading, initialData, fundTypes, queueTypes, optionType } = useData({
    ssrData: ssrData.items,
    activeObjectTab: activeObjectTab,
    defaultObjectTab,
    gridApi,
    activeCategoryTab,
  });
  const openComingSoonModal = useCallback(() => {
    toggleComingSoon(true);
  }, []);
  useSocketRoom(rooms.closeAndLastPrice);
  return (
    <PageWrapper className="page" id={styles.marketInfo}>
      <SymbolLiveDataContext>
        <MarketMapContext.Provider
          value={{
            openComingSoonModal,
          }}
        >
          <section className="only-desktop">
            <Breadcrumb
              rtl
              items={[
                {
                  key: 'home',
                  label: (
                    <CustomLink href={navigateTo.home}>{t('home')}</CustomLink>
                  ),
                },
                {
                  key: 'marketOverview',
                  label: (
                    <CustomLink href={navigateTo.marketOverview}>
                      {t('marketOverview')}
                    </CustomLink>
                  ),
                },
                {
                  key: 'internalPage',
                  label: <h1>{t('marketInfo')}</h1>,
                },
              ]}
            />
          </section>

          <section
            id={styles.topTabs}
            //className={isScrollingUp ? styles.fullSticky : styles.halfSticky}
          >
            <TabButtons
              id={styles.objectTabs}
              onChange={(tab) => setActiveObjectTab(tab as ObjectTabsEnum)}
              activeKey={activeObjectTab}
              variant="ink-bar"
              mobileVariant="bordered"
              className={'objects-tab-test'}
              tabs={tabs.map((x) => ({
                key: x.key,
                text: x.title ?? t(x.key),
              }))}
            />
            <div id={styles.ctageoryTabsWrapper}>
              <CategoryTabs
                defaultTab={defaultCategoryTab}
                tabs={tabs}
                activeObjectTab={activeObjectTab}
                id={styles.categoryTabs}
                queueTypes={queueTypes}
                fundTypes={fundTypes}
                optionTypes={optionType}
                onSelectFundType={onSelectFundType}
                activeTab={activeCategoryTab}
                onSelectQueueType={onSelectQueueType}
                onSelectOptionType={onSelectOptionType}
                setActiveTab={setActiveCategoryTab}
              />
            </div>
          </section>
          <section id={styles.gridWrapper}>
            {ssrData.isBot ? (
              <BotRecords data={ssrData.items} />
            ) : (
              <CustomAgGrid2
                className={styles.agGrid}
                columnDefs={initialColumns}
                rowData={initialData}
                enableRtl
                defaultColDef={defaultColDef}
                maintainColumnOrder={false}
                isExternalFilterPresent={isExternalFilterPresent}
                doesExternalFilterPass={doesExternalFilterPass}
                onSortChanged={onSortChanged}
                onGridReady={onGridReady}
                onBodyScroll={onGridScroll}
                disableAuthOverlay={
                  activeObjectTab === ObjectTabsEnum.stocks &&
                  activeCategoryTab === effect_on_index_tab
                }
              />
            )}
          </section>
          {isComingSoonOpen && (
            <ComingSoon
              handleClose={() => toggleComingSoon(false)}
              statusOpen={true}
              modalMode
            />
          )}
        </MarketMapContext.Provider>
      </SymbolLiveDataContext>
    </PageWrapper>
  );
};
export default MarketInfo;
