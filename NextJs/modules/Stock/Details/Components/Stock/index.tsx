import { mergeClass } from 'helpers/utils/string';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import { ISharedTrendsRef } from 'modules/Shared/Components/Trends';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import styles from 'public/styles/app/stock/details/index.module.scss';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Tab, Tabs } from 'react-kod';
import Context from '../../Context';
import { StockBaseInfoResponse } from '../../Models';
import ClientRenderingStock from './ClientRenderingStock';
import FurtherInfo from './FurtherInfo';
import OneGlance from './OneGlance';
import StockReturnChart from './StockReturn/StockReturnChart';
import SymbolTradingInfo from './SymbolTradingInfo';
import Technical from './Technical';
import TopInfo from './TopInfo/TopInfo';
import TrendCharts from './Trends/TrendCharts';

const StockPage = ({ data }: { data: StockBaseInfoResponse }) => {
  const { t } = useTranslation();
  const trendsRef = useRef<ISharedTrendsRef>(null);
  const { onTabChange, activeTab } = useTabsChangeQS('view', 'inOneGlance');
  const { activeTab: eventsActiveTab, onTabChange: onEventsTabChange } =
    useTabsChangeQS('event', 'supervisorMessage');
 const { activeTab: activeTrendTab, onTabChange: setActiveTrendTab } =
   useTabsChangeQS('trend', 'real-cashflow-trend');


  return (
    <ContextProvider isinList={[data?.instrumentIsin as string]}>
      <Context.Provider value={data}>
        <PageWrapper id="stock" className={mergeClass(styles.stock)}>
          <Row className="wrapper-section" gutter={[20, 20]}>
            <Col className="xs-24 sm-24 lg-24">
              <TopInfo onEventsTabChange={onEventsTabChange} />
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <Card>
                <Tabs
                  onChange={onTabChange}
                  activeTab={activeTab}
                  id="main-charts"
                >
                  <Tab
                    title={t('inOneGlance')}
                    key="inOneGlance"
                    tabKey="inOneGlance"
                  >
                    <OneGlance onTabChange={onTabChange} />
                  </Tab>
                  <Tab
                    title={t('returns')}
                    key="returns"
                    tabKey="returns"
                    data-e2e-id={'returns-tab'}
                  >
                    <div style={{ position: 'relative' }}>
                      <AuthOverlay styles={{ top: '30px' }} />
                      <StockReturnChart />
                    </div>
                  </Tab>
                  <Tab
                    title={t('trends')}
                    key="trends"
                    tabKey="trends"
                    data-e2e-id={'trends-tab'}
                  >
                    <div style={{ position: 'relative' }}>
                      <AuthOverlay styles={{ top: '50px' }} />
                      <TrendCharts
                        {...data.trends}
                        ref={trendsRef}
                        onTabChange={setActiveTrendTab}
                        activeTrendTab={activeTrendTab}
                      />
                    </div>
                  </Tab>

                  <Tab
                    title={t('technical')}
                    key="technical"
                    tabKey="technical"
                  >
                    <div style={{ position: 'relative' }}>
                      <AuthOverlay styles={{ zIndex: 99 }} />
                      <Technical />
                    </div>
                  </Tab>
                </Tabs>
              </Card>
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <SymbolTradingInfo />
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <FurtherInfo />
            </Col>
            <ClientRenderingStock
              onEventsTabChange={onEventsTabChange}
              eventsActiveTab={eventsActiveTab}
              symbol={data.symbol}
            />
          </Row>
        </PageWrapper>
      </Context.Provider>
    </ContextProvider>
  );
};
export default StockPage;
