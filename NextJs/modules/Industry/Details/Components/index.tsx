import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useSocketRoom from 'modules/Shared/Hooks/useSocketRoom';
import { rooms } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/industry/details/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Col, Row } from 'react-kod';
import { IndustryDetailsContext } from '../Context';
import { TIndustryDetailsBaseInfoResponse } from '../Models';
import ClientRenderingIndustry from './ClientRenderingIndustry';
import FurtherInfo from './FurtherInfo';
import SymbolTradingInfo from './SymbolTradingInfo';
import TopInfo from './TopInfo';
import View from './View';

const Industry = ({ data }: { data: TIndustryDetailsBaseInfoResponse }) => {
  const { t } = useTranslation();
  useSocketRoom(rooms.stock(data.isin));

  return (
    <ContextProvider isinList={[data?.isin as string]}>
      <IndustryDetailsContext.Provider value={data}>
        <PageWrapper
          id="industry-details"
          className={mergeClass(
            styles[`industry-details`],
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
                    key: 'stockScreener',
                    label: (
                      <CustomLink href={navigateTo.stockScreener}>
                        {t('stockScreener')}
                      </CustomLink>
                    ),
                  },
                  {
                    key: 'industry-details',
                    label: data.name,
                  },
                ]}
              />
            </Col>
          </Row>
          <Row className="wrapper-section" gutter={[20, 20]}>
            <Col className="xs-24 sm-24 lg-24">
              <TopInfo />
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <View />
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <SymbolTradingInfo />
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <FurtherInfo />
            </Col>
          </Row>
            <ClientRenderingIndustry symbol={data.name} />
        </PageWrapper>
      </IndustryDetailsContext.Provider>
    </ContextProvider>
  );
};
export default Industry;
