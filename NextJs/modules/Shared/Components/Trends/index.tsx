import { substractDate } from 'helpers/utils/date';
import TrendsContext from 'modules/Shared/Context/Trends';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { ITab, ITabInfo, TrendFilterProps } from 'modules/Shared/Models/Trends';
import styles from 'public/styles/app/shared/trends.module.scss';
import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { Tab, Tabs } from 'react-kod';
import { ChartRangeType } from '../../Models';
import ChartFilter from './ChartFilter';
import { mergeClass } from 'helpers/utils/string';

interface ITrends {
  id?: string;
  className?: string;
  tabs: ITab[];
  ranges?: ChartRangeType[];
  startDate: number;
  lastDate: number;
  afterTabChanged?: (key: string) => void;
  disableTodayDateValidation?: boolean;
  defaultActiveTab?: string;
  onTabChange?: (tab: string) => void;
  activeTab?: string;
  defaultRange?: ChartRangeType;
  keyActiveTrend?:string
}

export interface ISharedTrendsRef {
  handleChangeRange: ((newRange: ChartRangeType) => void) | undefined;
}

const Trends = forwardRef<ISharedTrendsRef, ITrends>((props, ref) => {
  const { activeTab: queryActiveTab, onTabChange } = useTabsChangeQS(
    props.keyActiveTrend ??'trend',
    props.activeTab ?? props.tabs[0].key
  );
  const activeTab = props.activeTab ?? queryActiveTab;
  const [tabsInfo, setTabsInfo] = useState<{ [key: string]: ITabInfo }>({});

  const initialFilterState = useMemo(() => {
    const toDate = props.lastDate
      ? props.lastDate
      : substractDate({ offset: 1, type: 'year' });
    return {
      range: props.defaultRange ?? ChartRangeType.OneYear,
      updating: false,
      updateCharts: false,
      dates: [
        substractDate({ offset: 1, type: 'year', startDate: new Date(toDate) }),
        new Date(toDate),
      ] as [Date | null, Date],
    };
  }, [props.lastDate]);

  const [filter, setFilter] = useState<TrendFilterProps>(initialFilterState);

  const handleChangeRange = (newRange: ChartRangeType) => {
    let toDate = props.lastDate ?? null;
    switch (newRange) {
      case ChartRangeType.OneMonth:
        setFilter({
          dates: [
            substractDate({
              offset: 1,
              type: 'month',
              startDate: new Date(toDate),
            }),
            new Date(toDate),
          ],
          range: newRange,
          updating: true,
          updateCharts: true,
        });
        break;
      case ChartRangeType.ThreeMonths:
        setFilter({
          dates: [
            substractDate({
              offset: 3,
              type: 'month',
              startDate: new Date(toDate),
            }),
            new Date(toDate),
          ],
          range: newRange,
          updating: true,
          updateCharts: true,
        });
        break;
      case ChartRangeType.SixMonths:
        setFilter({
          dates: [
            substractDate({
              offset: 6,
              type: 'month',
              startDate: new Date(toDate),
            }),
            new Date(toDate),
          ],
          range: newRange,
          updating: true,
          updateCharts: true,
        });
        break;
      case ChartRangeType.OneYear:
        setFilter({
          dates: [
            substractDate({
              offset: 1,
              type: 'year',
              startDate: new Date(toDate),
            }),
            new Date(toDate),
          ],
          range: newRange,
          updating: true,
          updateCharts: true,
        });
        break;
      default:
        setFilter({
          dates: [
            new Date(props.startDate) ?? null,
            new Date(props.lastDate) ?? null,
          ],
          range: newRange,
          updating: true,
          updateCharts: true,
        });
        break;
    }
  };
  useImperativeHandle(ref, () => ({
    handleChangeRange,
  }));

  const handleTabChanged = useCallback(
    (tab: string) => {
      if (props.onTabChange) {
        props.onTabChange(tab);
      } else {
        onTabChange(tab);
      }
    },
    [props.onTabChange, onTabChange]
  );

  const handleSetTabInfo = useCallback((key: string, info: ITabInfo) => {
    setTabsInfo((s) => ({
      ...s,
      [key]: info,
    }));
  }, []);
  useLayoutEffect(() => {
    if (filter.updateCharts) {
      Object.keys(tabsInfo).forEach((tabKey) => {
        tabsInfo[tabKey].chart.xAxis[0].setExtremes(
          filter.dates[0]?.getTime(),
          filter.dates[1]?.getTime()
        );
      });
    }
  }, [filter, tabsInfo]);

  return (
    <TrendsContext.Provider
      value={{
        filter,
        setFilter,
        lastDate: props.lastDate,
        setTabInfo: handleSetTabInfo,
      }}
    >
      <section className={mergeClass(styles.trends, props.className)}>
        <Tabs
          changeToInputSelectInMobile
          variant="bordered-pill"
          alignTitles="center"
          activeTab={activeTab}
          onChange={handleTabChanged}
        >
          {props.tabs.map((tab) => (
            <Tab
              key={tab.key}
              tabKey={tab.key}
              title={<span className="font-normal">{tab.title}</span>}
            >
              {tab.content}
            </Tab>
          ))}
        </Tabs>
        <ChartFilter
          ranges={props.ranges}
          filter={filter}
          setFilter={setFilter}
          handleChangeRange={handleChangeRange}
          startDate={tabsInfo[activeTab]?.minDate ?? props.startDate}
          lastDate={tabsInfo[activeTab]?.maxDate ?? props.lastDate}
        />
      </section>
    </TrendsContext.Provider>
  );
});

export default Trends;
