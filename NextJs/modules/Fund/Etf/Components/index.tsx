import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import FundSummarySection from 'modules/Fund/Shared/Components/FundSummarySection';
import Operation from 'modules/Fund/Shared/Components/Operation';
import SymbolTradingInfo from 'modules/Fund/Shared/Components/SymbolTradingInfo';
import { default as Context } from 'modules/Fund/Shared/Context/EtfDetailsContext';
import { EtfBaseInfoResponse } from 'modules/Fund/Shared/Models';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import ComingSoon from 'modules/Shared/Components/ComingSoon';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import { ISharedTrendsRef } from 'modules/Shared/Components/Trends';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/details/index.module.scss';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Card, Col, Row, Tab, Tabs } from 'react-kod';
import ClientRenderingEtf from './ClientRenderingEtf';
import OneGlance from './OneGlance';
import TopInfo from './TopInfo';
import TrendCharts from './TrendCharts';

const Etf = ({ data }: { data: EtfBaseInfoResponse }) => {
  const { t } = useTranslation();
  const trendsRef = useRef<ISharedTrendsRef>(null);
  const { activeTab, onTabChange } = useTabsChangeQS('view', 'inOneGlance');
  const { activeTab: activeTrendTab, onTabChange: setActiveTrendTab } =
    useTabsChangeQS(
      'trend',
      isFeatureConfirmed(featuresEnum.fund_details_retruns_trend)
        ? 'returns-trend'
        : 'price-trend'
    );

  const handlerNavigateBetweenNestedTab = (
    viewTab: string,
    trendTab?: string
  ) => {
    onTabChange(viewTab);
    if (trendTab) {
      setActiveTrendTab(trendTab);
      if (trendTab === 'bubble-price-trend') {
        setTimeout(() => {
          trendsRef.current?.handleChangeRange?.(ChartRangeType.OneMonth);
        }, 500);
      }
    }
  };
  const listTab = [
    {
      title: 'inOneGlance',
      key: 'inOneGlance',
      component: (
        <OneGlance
          nationalCode={data?.nationalCode}
          handlerNavigateBetweenTab={handlerNavigateBetweenNestedTab}
        />
      ),
    },

    {
      title: 'returns',
      key: 'returns',
      component: (
        <div style={{ position: 'relative' }}>
          <AuthOverlay styles={{ top: '70px' }} />

          <Operation data={data?.operation} nationalCode={data.nationalCode}/>
        </div>
      ),
    },
    {
      title: 'trends',
      key: 'trends',
      component: (
        <div style={{ position: 'relative' }}>
          <AuthOverlay styles={{ top: '50px' }} />
          <TrendCharts
            {...data.trends}
            ref={trendsRef}
            onTabChange={setActiveTrendTab}
            activeTrendTab={activeTrendTab}
          />
        </div>
      ),
    },
  ];

  return (
    <ContextProvider isinList={[data?.instrumentIsin]}>
      <Context.Provider value={data}>
        <PageWrapper
          id="fund-details"
          className={mergeClass(
            styles[`fund-details`],
            'page',
          )}
        >
          <Row gutter={[20, 20]}>
            <Col className={mergeClass(styles[`breadcrumb-wrapper`], 'xs-24')}>
              <Breadcrumb
                items={[
                  {
                    key: 'home',
                    label: (
                      <CustomLink href={navigateTo.home}>
                        {t('home')}
                      </CustomLink>
                    ),
                  },
                  {
                    key: 'fundScreener',
                    label: (
                      <CustomLink href={navigateTo.fundScreenerEtf}>
                        {t('fundEtfScreener')}
                      </CustomLink>
                    ),
                  },
                  {
                    key: 'filterByBasicCriteria',
                    label: data?.topInfo?.nickName ?? data?.name,
                  },
                ]}
              />
            </Col>
          </Row>
          {data.isComingSoon ? (
            <ComingSoon />
          ) : (
            <Row gutter={[20, 20]}>
              <Col className="xs-24 sm-24 lg-24">
                <TopInfo />
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <Card>
                  <Tabs
                    activeTab={activeTab}
                    onChange={onTabChange}
                    className={`custom-tabs ${styles['main-charts']}`}
                    id="main-charts"
                  >
                    {listTab.map((item) => (
                      <Tab
                        title={t(item.title)}
                        key={item.key}
                        tabKey={item.key}
                      >
                        {item.component}
                      </Tab>
                    ))}

                   
                  </Tabs>
                </Card>
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <SymbolTradingInfo data={data.symbolTradingInfo} />
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <FundSummarySection data={data.summary} />
              </Col>
              <ClientRenderingEtf />
            </Row>
          )}
        </PageWrapper>
      </Context.Provider>
    </ContextProvider>
  );
};
export default Etf;
