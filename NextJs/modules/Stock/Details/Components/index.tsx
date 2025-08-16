import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import CustomLink from 'modules/Shared/Components/CustomLink';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import styles from 'public/styles/app/stock/details/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Col, Row, TabButtons } from 'react-kod';
import Context from '../Context';
import useControl from '../Hooks/useControl';
import StockBaseInfoResponse, { TabOptionEnum } from '../Models';
import SwitchStockTabs from './SwitchStockTabs';

const StockMainPage = ({ data }: { data: StockBaseInfoResponse }) => {
  const { t } = useTranslation();
  const {  activeMainTab, handleActiveTab } = useControl();


  return (
    <ContextProvider isinList={[data?.instrumentIsin as string]}>
      <Context.Provider value={data}>
        <PageWrapper
          id="main-stock"
          className={mergeClass(
            styles.stock,
            'page',
          )}
        >
          <Row gutter={data?.hasOption ? [20, 0] : [20, 20]}>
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
                    key: 'stock',
                    label: data.symbol,
                  },
                ]}
              />
            </Col>
          </Row>
          {data?.hasOption && 
          <div className={styles.tabsWrapper}>
        <TabButtons
          id="tab-option-stock"
          className={mergeClass(styles.mainTabs, 
            styles.adaptiveMainTabs,
          )}
          initialActiveKey={TabOptionEnum.stock}
          activeKey={activeMainTab}
          onChange={handleActiveTab as () => void}
          tabs={[
            {
              key: TabOptionEnum.stock,
              text: t('stock'),
            },
            {
              key: TabOptionEnum.option,
              text: t('option'),
            },
        
          ]}
        />
      </div>}
    
        <SwitchStockTabs
          activeTab={activeMainTab}
         data={data}
          
        />
     
        
        </PageWrapper>
      </Context.Provider>
    </ContextProvider>
  );
};
export default StockMainPage;
