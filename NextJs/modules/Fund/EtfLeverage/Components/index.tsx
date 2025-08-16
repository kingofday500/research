import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import FundSummarySection from 'modules/Fund/Shared/Components/FundSummarySection';
import Operation from 'modules/Fund/Shared/Components/Operation';
import SymbolTradingInfo from 'modules/Fund/Shared/Components/SymbolTradingInfo';
import { EtfLeverageBaseInfoResponse } from 'modules/Fund/Shared/Models';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import ComingSoon from 'modules/Shared/Components/ComingSoon';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import { ISharedTrendsRef } from 'modules/Shared/Components/Trends';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/fund/etf-leverage/index.module.scss';
import { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Card, Col, Row, Tab, Tabs } from 'react-kod';
import Context from '../Context';
import ClientRenderingEtfLeverage from './ClientRenderingEtfLeverage';
import OneGlance from './OneGlance';
import TopInfo from './TopInfo';
import TrendCharts from './TrendCharts';

const Etf = ({ data }: { data: EtfLeverageBaseInfoResponse }) => {
  const { t } = useTranslation();
  const trendsRef = useRef<ISharedTrendsRef>(null);
  const { activeTab, onTabChange } = useTabsChangeQS('view', 'inOneGlance');
  const trendsDefaultActiveTab = useMemo(() => {
    if (isFeatureConfirmed(featuresEnum.fund_details_retruns_trend))
      return 'returns-trend';
    else return 'trades-value-trend';
  }, []);
  const { activeTab: activeTrendTab, onTabChange: setActiveTrendTab } =
    useTabsChangeQS('trend', trendsDefaultActiveTab);

  const handlerNavigateBetweenNestedTab = (
    viewTab: string,
    trendTab?: string
  ) => {
    onTabChange(viewTab);
    if (trendTab) {
      setActiveTrendTab(trendTab);
      if (trendTab === 'bubble-price-trend') {
        trendsRef.current?.handleChangeRange?.(ChartRangeType.OneMonth);
      }
    }
  };

  const listTab = [
    {
      title: 'inOneGlance',
      key: 'inOneGlance',
      component: (
        <OneGlance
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
          <Operation data={data?.operation} nationalCode={data.nationalCode} />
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
          id="fund-etf-leverage-details"
          className={mergeClass(
            styles[`fund-etf-leverage-details`],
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
                    className="custom-tabs"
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
                    {/* <Tab title={t('inOneGlance')} key="inOneGlance">
                      <OneGlance
                        handlerNavigateBetweenTab={
                          handlerNavigateBetweenNestedTab
                        }
                      />{' '}
                    </Tab>
                    <Tab title={t('function')} key="function">
                      <Operation data={data?.operation} />
                    </Tab>
                    <Tab title={t('trends')} key="trends">
                      <TrendCharts
                        {...data.trends}
                        onTabChange={setActiveTrendTab}
                        activeTrendTab={activeTrendTab}
                      />
                    </Tab> */}
                  </Tabs>
                </Card>
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <SymbolTradingInfo data={data.symbolTradingInfo} />
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <FundSummarySection data={data.summary} />
              </Col>
              <ClientRenderingEtfLeverage />
            </Row>
          )}
        </PageWrapper>
      </Context.Provider>
    </ContextProvider>
  );
};
export default Etf;
