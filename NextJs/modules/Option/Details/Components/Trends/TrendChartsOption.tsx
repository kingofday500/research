import { convertToDateTime } from 'helpers/utils/date';
import CtxOptionDetails from 'modules/Option/Details/CtxOptionDetails';
import {
  ISharedTrendsRef,
  default as SharedTrends,
} from 'modules/Shared/Components/Trends';
import { ITab } from 'modules/Shared/Models/Trends';
import styles from "public/styles/app/option/details/trend-option.module.scss";
import {
  forwardRef,
  useContext,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';
import Lever from './Lever';
import OpenPositions from './OpenPositions';
import TradesValueOption from './TradesValueOption';

type TProps = {
  activeTrendTab?: string;
  onTabChange?: (tab: string) => void;
};

const TrendChartsOption = forwardRef<ISharedTrendsRef, TProps>((props, ref) => {
  const { instrumentIsin, trends } = useContext(CtxOptionDetails) ?? {};
  const trendsRef = useRef<ISharedTrendsRef>(null);

  useImperativeHandle(ref, () => ({
    handleChangeRange: trendsRef.current?.handleChangeRange,
  }));

  const { t } = useTranslation();
  const tabs = useMemo(() => {
    let result: ITab[] = [];

    result.push({
      title: t('tradesValue'),
      content: (
        <TradesValueOption
          tabKey="trades-value-trend"
          instrumentIsin={instrumentIsin!}
        />
      ),
      key: 'trades-value-trend',
    });

    result.push({
      title: t('openPositions'),
      content: (
        <OpenPositions
          tabKey="openPositions-value-trend"
          instrumentIsin={instrumentIsin!}
        />
      ),
      key: 'openPositions-value-trend',
    });

    result.push({
      title: t('lever'),
      content: (
        <Lever tabKey="lever-value-trend" instrumentIsin={instrumentIsin!} />
      ),
      key: 'lever-value-trend',
    });
    return result;
  }, []);
  return (
    <SharedTrends
      className={styles.wrapper}
      ref={trendsRef}
      tabs={tabs}
      activeTab={props.activeTrendTab}
      onTabChange={props.onTabChange}
      lastDate={convertToDateTime(trends?.endDate!)?.getTime()!}
      startDate={convertToDateTime(trends?.beginDate!)?.getTime()!}
    />
  );
});
export default TrendChartsOption;
