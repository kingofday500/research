import { Card, Spinner, Tab, Tabs } from 'react-kod';

import { mergeClass } from 'helpers/utils/string';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useTranslation } from 'react-i18next';
import { KeyValue, TCombination } from '../../Models';
import AssetIndustries from './AssetIndustries';
import Owners from './Owners';
import styles from '/public/styles/app/fund/shared/combination.module.scss';
const Combination = ({
  data,
  loading,
  isETF,
}: {
  data:
    | (TCombination & {
        lastStockHoldersAsKeyValue?: KeyValue[];
        individualCorporationAsKeyValue?: KeyValue[];
      })
    | undefined;
  isETF?: boolean;
  loading?: boolean;
}) => {
  const { t } = useTranslation();
  const { activeTab, onTabChange } = useTabsChangeQS(
    'combination',
    'assetIndustries'
  );
  return (
    <Card
      id="combination"
      className={mergeClass(`tabs-wrapper`, styles.wrapper)}
    >
      {data && !loading ? (
        <Tabs activeTab={activeTab} onChange={onTabChange}>
          <Tab
            title={
              <h2 className="font-normal">
                {t('lastCombinationOfAssetsAndIndustries')}
              </h2>
            }
            key="assetIndustries"
            tabKey="assetIndustries"
          >
            <AssetIndustries
              data={{
                allAssetsListAsKeyValue: data?.allAssetsListAsKeyValue,
                industryStructure5MostAsKeyValue:
                  data?.industryStructure5MostAsKeyValue,
              }}
            />
          </Tab>
          <Tab
            title={<h2 className="font-normal">{t('holdersComposition')}</h2>}
            key="holdersComposition"
            tabKey="holdersComposition"
          >
            <Owners
              data={{
                lastStockHoldersAsKeyValue: data?.lastStockHoldersAsKeyValue,
                individualCorporationAsKeyValue:
                  data?.individualCorporationAsKeyValue,
                premiumOwnersAsKeyValue: data?.premiumOwnersAsKeyValue,
              }}
              isETF={isETF}
            />
          </Tab>
        </Tabs>
      ) : (
        <div className={mergeClass('w-100 center', styles.wrapper_loading)}>
          <Spinner />
        </div>
      )}
    </Card>
  );
};
export default Combination;
