import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import FundSummarySection from 'modules/Fund/Shared/Components/FundSummarySection';
import Operation from 'modules/Fund/Shared/Components/Operation';
import Context from 'modules/Fund/Shared/Context/MutualDetailsContext';
import { MutualBaseInfoResponse } from 'modules/Fund/Shared/Models';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import ComingSoon from 'modules/Shared/Components/ComingSoon';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import styles from 'public/styles/app/fund/details/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Card, Col, Row, Tab, Tabs } from 'react-kod';
import ClientRenderingMutual from './ClientRenderingMutual';
import TopInfo from './TopInfo';
import TrendCharts from './TrendCharts';

const Mutual = ({ data }: { data: MutualBaseInfoResponse }) => {
  const { t } = useTranslation();
  const { activeTab, onTabChange } = useTabsChangeQS('view', 'returns');

  return (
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
                    <CustomLink href={navigateTo.home}>{t('home')}</CustomLink>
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
            <Col className="lg-24 sm-24 xs-24">
              <TopInfo />
            </Col>
            <Col className="lg-24 sm-24 xs-24">
              <Card>
                <Tabs
                  activeTab={activeTab}
                  onChange={onTabChange}
                  className="custom-tabs"
                  id="main-charts"
                >
                  <Tab title={t('returns')} key="returns" tabKey="returns">
                    <Operation data={data?.operation}  nationalCode={data.nationalCode}/>
                  </Tab>
                  <Tab title={t('trends')} key="trends" tabKey="trends">
                    <div style={{ position: 'relative' }}>
                      <AuthOverlay styles={{ top: '50px' }} />
                      <TrendCharts {...data.trends} />
                    </div>
                  </Tab>
                </Tabs>
              </Card>
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <FundSummarySection data={data.summary} />
            </Col>
            <ClientRenderingMutual />
          </Row>
        )}
      </PageWrapper>
    </Context.Provider>
  );
};
export default Mutual;
