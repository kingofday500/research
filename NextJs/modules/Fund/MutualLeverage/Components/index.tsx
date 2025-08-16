import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import FundSummarySection from 'modules/Fund/Shared/Components/FundSummarySection';
import Operation from 'modules/Fund/Shared/Components/Operation';
import { MutualLeverageBaseInfoResponse } from 'modules/Fund/Shared/Models';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import ComingSoon from 'modules/Shared/Components/ComingSoon';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import styles from 'public/styles/app/fund/mutual-leverage/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Card, Col, Row, Tab, Tabs } from 'react-kod';
import Context from '../Context';
import ClientRenderingMutualLeverage from './ClientRenderingMutualLeverage';
import TopInfo from './TopInfo';
import TrendCharts from './TrendCharts';

const Etf = ({ data }: { data: MutualLeverageBaseInfoResponse }) => {
  const { t } = useTranslation();

  const { activeTab, onTabChange } = useTabsChangeQS('view', 'returns');
  return (
    <ContextProvider>
      <Context.Provider value={data}>
        <PageWrapper
          id="fund-mutual-leverage-details"
          className={mergeClass(
            styles['fund-mutual-leverage-details'],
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
                      <CustomLink href={navigateTo.fundScreener}>
                        {t('mutualFundScreener')}
                      </CustomLink>
                    ),
                  },
                  {
                    key: 'filterByBasicCriteria',
                    label: data?.topInfo?.nickName ?? data?.topInfo?.name,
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
                    <Tab title={t('returns')} key="returns" tabKey='returns'>
                      <Operation data={data?.operation} nationalCode={data.nationalCode}/>
                    </Tab>
                    <Tab title={t('trends')} key="trends" tabKey='trends'>
                        <div style={{ position: 'relative' }}>
                      <AuthOverlay  styles={{top:"50px"}} />
                      <TrendCharts {...data?.trends} />
                    </div>
                    </Tab>
                  </Tabs>
                </Card>
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <FundSummarySection data={data.summary} />
              </Col>
              <ClientRenderingMutualLeverage parentTrends={data?.parentTrends}/>
              {/* <Col className="xs-24 sm-24 lg-24">
                <FurtherInfoSection
                  data={data.furtherInfo}
                  moreBasicInformation={moreBasicInformation}
                  hasMutualLeverage
                />
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <Combination data={data.combination}  />
              </Col>
              <Col className="xs-24 sm-24 lg-24">
                <Col className="xs-24 sm-24 lg-24">
                  <Card id="leverageSection">
                    <Tabs className="custom-tabs" id="main-charts">
                      <Tab title={t('leverage')} key="one-glance">
                        <IntroductionLeverage data={data.leverageInfo} />
                      </Tab>
                      <Tab title={t('trends')} key="operation">
                        <ParentTrendCharts {...data?.parentTrends} />
                      </Tab>
                    </Tabs>
                  </Card>
                </Col>
              </Col> */}
            </Row>
          )}
        </PageWrapper>
      </Context.Provider>
    </ContextProvider>
  );
};
export default Etf;
