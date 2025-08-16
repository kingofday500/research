import { mergeClass } from 'helpers/utils/string';
import { TrendUp } from 'iconsax-react';
import useGlobalPrices from 'modules/Home2/Hooks/GlobalPrices/useGlobalPrices';
import { useGlobalPricesModal } from 'modules/Home2/Hooks/GlobalPrices/useGlobalPricesModal';
import { useGlobalPricesTabs } from 'modules/Home2/Hooks/GlobalPrices/useGlobalPricesTabs';
import useManageQueryParams from 'modules/Shared/Hooks/useManageQueryParams';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/home2/global-prices.module.scss';
import { useTranslation } from 'react-i18next';
import { Spinner, Tab, Tabs } from 'react-kod';
import GlobalPricesSlider from './GlobalPriceSlider';
import Container from 'modules/Shared/Components/Container';

const GlobalPricesModal = dynamic(() => import('./GlobalPricesModal'));

const GlobalPrices = () => {
  const { t } = useTranslation();
  const { queryState, addQueryParams, deleteQueryParams } =
    useManageQueryParams<{
      compareValue: string | undefined;
      code: string | undefined;
      type: string | undefined;
    }>();
  const { data, ref, loading } = useGlobalPrices({
    type: queryState.type as string,
    code: queryState.code as string,
  });
  const { tabs, selectedTab, selectedData, activeTab, onTabChange } =
    useGlobalPricesTabs({ query: queryState, data });
  const {  openModal, handleModalClose } = useGlobalPricesModal({
    tabs,
    addQueryParams,
    deleteQueryParams,
  });
  return (
    <Container ref={ref} className={mergeClass(styles.globalPrices)}>
      <div
        className={mergeClass(styles.container, styles.container)}
      >
        <div className={styles.section}>
          <TrendUp className='only-desktop' variant="Bold" size={48} color="var(--blue)" />
          <p className={styles.title}>{t('prices')}</p>
        </div>
        {data && !loading ? (
          <>
            <Tabs variant="pill" activeTab={activeTab} onChange={onTabChange}>
              {tabs.map((tab) => (
                <Tab
                  key={tab.tabKey}
                  title={<span className="bold">{tab.tabTitle}</span>}
                  tabKey={tab.tabKey}
                >
                  <GlobalPricesSlider
                    data={tab.data}
                    tabKey={tab.tabKey}
                    baseCurrency={tab.baseCurrency}
                    openModal={openModal}
                  />
                </Tab>
              ))}
            </Tabs>
            {queryState.type && queryState.code && selectedData && (
              <GlobalPricesModal
                open={true}
                type={queryState.type}
                compareValue={queryState.compareValue}
                code={queryState.code}
                onClose={handleModalClose}
                baseData={selectedData}
                globalPricesData={data}
                addQueryParams={addQueryParams}
                baseCurrency={selectedTab?.baseCurrency}
              />
            )}
          </>
        ) : (
          <div className="w-100 center">
            <Spinner />
          </div>
        )}
      </div>
    </Container>
  );
};

export default GlobalPrices;
