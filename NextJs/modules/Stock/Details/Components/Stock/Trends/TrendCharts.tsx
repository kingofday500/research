import infoDescription from 'config/api/realData/tooltipInfo.json';
import { convertToDateTime } from 'helpers/utils/date';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import {
  ISharedTrendsRef,
  default as SharedTrends,
} from 'modules/Shared/Components/Trends';
import { ITab, TrendChartProps } from 'modules/Shared/Models/Trends';
import context from 'modules/Stock/Details/Context';
import {
  forwardRef,
  useContext,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Tooltip } from 'react-kod';
import RealCashFlow from './RealCashFlow';


type TProps = TrendChartProps & {
  activeTrendTab?: string;
  onTabChange?: (tab: string) => void;
};

const TrendCharts = forwardRef<ISharedTrendsRef, TProps>((props, ref) => {
  const trendsRef = useRef<ISharedTrendsRef>(null);
  const { instrumentIsin } = useContext(context) ?? {};

  useImperativeHandle(ref, () => ({
    handleChangeRange: trendsRef.current?.handleChangeRange,
  }));

  const { t } = useTranslation();
  const tabs = useMemo(() => {
    let result: ITab[] = [];
    result.push({
      title: (
        <>
          {t('realCashFlow')}
          <Tooltip title={infoDescription.realCashFlow}>
            <InfoIcon size={16} style={{ fontSize: 14, marginLeft: 4 }} />
          </Tooltip>
        </>
      ),
      content: (
        <RealCashFlow tabKey="real-cashflow-trend" id={instrumentIsin!} />
      ),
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
});
export default TrendCharts;
