import { EQueueTypeEnum } from 'modules/Shared/Models/Fund';
import { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TabButtons } from 'react-kod';
import { ObjectTabsEnum, TMarketInfoTab } from '../models';
import FundTypes from './FundTypes';
import QueueTypes from './QueueTypes';
import OptionTypes from 'modules/MarketInfo/Components/OptionType';

interface IObjectTabs {
  activeObjectTab: ObjectTabsEnum;
  defaultTab: string;
  tabs: TMarketInfoTab[];
  id: string;
  onSelectQueueType: (type: string) => void;
  onSelectOptionType: (type: string) => void;
  queueTypes: {
    value: EQueueTypeEnum;
    label: string;
  }[];
  fundTypes: {
    value: string;
    label: string;
  }[];
  optionTypes: {
    value: string;
    label: string;
  }[];
  onSelectFundType: (type: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
const CategoryTabs = (props: IObjectTabs) => {
  const { t } = useTranslation();
  const isFirstLoad = useRef(true);
  const categoryTabs = useMemo(
    () =>
      props.tabs
        .find((x) => x.key === props.activeObjectTab)
        ?.children?.map((x) => ({
          key: x.key,
          text: x.title ?? t(x.key),
        })) ?? [],
    [props.activeObjectTab]
  );
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    const childs = props.tabs.find(
      (x) => x.key === props.activeObjectTab
    )?.children!;
    const newDefaultTab = childs[0].key!;
    if (newDefaultTab !== props.activeTab) props.setActiveTab(newDefaultTab);
  }, [props.activeObjectTab]);
  return (
    <div className="justify-between w-100">
      <TabButtons
        id={props.id}
        onChange={(t) => props.setActiveTab(t)}
        activeKey={props.activeTab}
        variant="pill"
        mobileVariant="ink-bar"
        hideScrollBar
        className={'category-tab-test'}
        tabs={categoryTabs}
        data-test-id="teb-button"
      />

      {/* only desktop */}
      {props.activeTab === 'buySellQueues' &&
        props.activeObjectTab === ObjectTabsEnum.stocks && (
          <QueueTypes
            types={props.queueTypes}
            onSelect={props.onSelectQueueType}
          />
        )}
      {props.activeObjectTab === ObjectTabsEnum.fund && (
        <FundTypes types={props.fundTypes} onSelect={props.onSelectFundType} />
      )}
      {props.activeTab === 'callAndPutOptions' &&
        props.activeObjectTab === ObjectTabsEnum.option && (
          <OptionTypes
            types={props.optionTypes}
            onSelect={props.onSelectOptionType}
          />
        )}
      {/* only desktop */}
    </div>
  );
};
export default CategoryTabs;
