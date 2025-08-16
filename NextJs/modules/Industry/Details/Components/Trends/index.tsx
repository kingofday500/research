import { convertToDateTime } from 'helpers/utils/date';
import { ITrends } from 'modules/Fund/Shared/Models';
import { IndustryDetailsContext } from 'modules/Industry/Details/Context';
import {
  ISharedTrendsRef,
  default as SharedTrends,
} from 'modules/Shared/Components/Trends';
import { ITab } from 'modules/Shared/Models/Trends';
import {
  forwardRef,
  useContext,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';
import RealCashFlow from './RealCashFlow';
type TTrendChartsProps = ITrends & {
  activeTrendTab?: string;
  onTabChange?: (tab: string) => void;
};

const TrendCharts = forwardRef<ISharedTrendsRef, TTrendChartsProps>(
  (props, ref) => {
    const trendsRef = useRef<ISharedTrendsRef>(null);
    useImperativeHandle(ref, () => ({
      handleChangeRange: trendsRef.current?.handleChangeRange,
    }));
    const { isin } = useContext(IndustryDetailsContext) ?? {};
    const { t } = useTranslation();
    const tabs = useMemo(() => {
      let result: ITab[] = [];
      result.push({
        title: t('realCashFlow'),
        content: <RealCashFlow tabKey="real-cashflow-trend" id={isin!} />,
        key: 'real-cashflow-trend',
      });
      result.push({
        title: 'P/E ttm',
        content: <></>,
        key: 'nav-diff-trend',
        disabled: true,
      });
      return result;
    }, []);
    return (
      <SharedTrends
        ref={trendsRef}
        tabs={tabs}
        activeTab={props.activeTrendTab}
        onTabChange={props.onTabChange}
        lastDate={convertToDateTime(props.lastTrendDate)?.getTime()!}
        startDate={convertToDateTime(props.activityStartDate)?.getTime()!}
      />
    );
  }
);
export default TrendCharts;
