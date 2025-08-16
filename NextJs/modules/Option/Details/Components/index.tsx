import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import { ISharedTrendsRef } from 'modules/Shared/Components/Trends';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import styles from 'public/styles/app/option/details/index.module.scss';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Card, Col, Row, Tab, Tabs } from 'react-kod';
import CtxOptionDetails from '../CtxOptionDetails';
import TOptionBaseInfoResponse from '../Models';
import BlackScholes from './BlackScholes';
import ClientRenderingOption from './ClientRenderingOption';
import TopInfo from './TopInfo';
import TrendChartsOption from './Trends/TrendChartsOption';

const OptionPage = ({ data }: { data: TOptionBaseInfoResponse }) => {
  const { t } = useTranslation();
  const trendsRef = useRef<ISharedTrendsRef>(null);
  const { activeTab, onTabChange } = useTabsChangeQS('view', 'trends');
  const { activeTab: activeTrendTab, onTabChange: setActiveTrendTab } =
    useTabsChangeQS('trend', 'trades-value-trend');
  const listTab = [
    {
      title: 'trends',
      key: 'trends',
      component: (
        <div style={{ position: 'relative' }}>
          <TrendChartsOption
            {...data.trends}
            ref={trendsRef}
            onTabChange={setActiveTrendTab}
            activeTrendTab={activeTrendTab}
          />
        </div>
      ),
    },
    {
      title: 'blackScholes',
      key: 'blackScholes',
      component: (
        <div style={{ position: 'relative' }}>
      <BlackScholes data={data.bshBaseData}/>
        </div>
      ),
    },
  ];
  return (
    <ContextProvider isinList={[data?.instrumentIsin as string]}>
      <CtxOptionDetails.Provider value={data}>
        <PageWrapper id="option" className={mergeClass(styles.wrapper, 'page')}>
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
                    key: 'option',
                    label: data.optionName,
                  },
                ]}
              />
            </Col>
          </Row>
          <Row gutter={[20, 20]}>
            <Col className="xs-24 sm-24 lg-24">
              <TopInfo />
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <Card className={styles.withoutShadowInMobile}>
                <Tabs
                  activeTab={activeTab}
                  onChange={onTabChange}
                  className={`custom-tabs ${styles['main-charts']}`}
                  id="main-charts"
                >
                  {listTab.map((item) => (
                    <Tab title={t(item.title)} key={item.key} tabKey={item.key}>
                      {item.component}
                    </Tab>
                  ))}
                </Tabs>
              </Card>
            </Col>
          </Row>
          <ClientRenderingOption instrumentIsin={data.instrumentIsin} />
        </PageWrapper>
      </CtxOptionDetails.Provider>
    </ContextProvider>
  );
};
export default OptionPage;
