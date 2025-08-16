import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { ctxStocks } from 'modules/MarketOverview/Context';
import ItemsList from 'modules/Shared/Components/EffectsOnIndex/ItemsList';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext, useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';

const IndexImpactMobile = () => {
  const { t } = useTranslation();
  const ctx = useContext(ctxStocks);
  const [detectMobile, setIsMobile] = useState(false);
  useLayoutEffect(() => {
    setIsMobile(detectingIsMobile());
  }, []);
  return (
    <Card className={styles.indexImpact}>
      <div className={styles.headerWrapper}>
        <Title as="h3" children="effectOnIndex" />
        <More
          href={navigateToMarketInfo({
            object: 'stocks',
            category: 'effectOnIndex',
            col: 'affect',
            sort: 'desc',
          })}
          target={'_self'}
        />
      </div>
      <div className={styles.indexImpact}>
        <Tabs className={styles.tabsContainer} defaultActiveTab="bourse">
          <Tab key="bourse" title={t('bourse')} tabKey="bourse">
            <div className={styles.wrapperTable}>
              <ItemsList
                tableClassName={styles.wrapperItems}
                data={ctx?.bourseIndexAffects ?? []}
              />
            </div>
          </Tab>
          <Tab key="otc" title={t('otc')} tabKey="otc">
            <div className={styles.wrapperTable}>
              <ItemsList tableClassName={styles.wrapperItems} data={ctx?.faraBourseIndexAffects ?? []} />
            </div>
          </Tab>
        </Tabs>
      </div>
    </Card>
  );
};

export default IndexImpactMobile;
