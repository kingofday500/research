import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { Offset } from 'modules/Shared/Models';

import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import GaugeState from 'modules/Shared/Components/GaugeState';
import {
  IndicatorRange,
  TradingViewIndicatorType,
} from 'modules/Stock/Details/Models';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row, Spinner, TabButtons } from 'react-kod';
import Indicators from './Indicators';
import styles from "public/styles/app/industry/indicators-info.module.scss"
type Offsets = Offset.day | Offset.week | Offset.month;
const IndicatorsInfo = ({
  loading,
  oneDay,
  oneWeek,
  oneMonth,
}: {
  loading: boolean;
  oneDay?: IndicatorRange | null;
  oneWeek?: IndicatorRange | null;
  oneMonth?: IndicatorRange | null;
}) => {
  const { t } = useTranslation();
  const [data, setData] = useState<IndicatorRange | null>();
  const { activeTab, onTabChange } = useTabsChangeQS(
    'technical_period',
    Offset.day.toString()
  );
  const handleTabChange = (key: Offsets) => {
    switch (key) {
      case Offset.week:
        setData(oneWeek);
        onTabChange(Offset.week.toString());
        break;
      case Offset.month:
        setData(oneMonth);
        onTabChange(Offset.month.toString());
        break;
      default:
        setData(oneDay);
        onTabChange(Offset.day.toString());
        break;
    }
  };
  useEffect(() => {
    if (loading) return;
    switch (activeTab) {
      case Offset.week.toString():
        setData(oneWeek);
        break;
      case Offset.month.toString():
        setData(oneMonth);
        break;
      default:
        setData(oneDay);
        break;
    }
  }, [loading, oneDay, oneWeek, oneMonth]);

  if (loading)
    return (
      <Col className="xs-24 sm-24 center" style={{ height: 500 }}>
        <Spinner />
      </Col>
    );
  return (
    <>
      <Col className="xs-24 sm-24" >
        <TabButtons
          activeKey={activeTab ?? Offset.day.toString()}
          onChange={(k) => handleTabChange(parseInt(k) as Offsets)}
          tabs={[
            {
              key: Offset.day.toString(),
              text: t('oneDay'),
              disabled: loading,
            },
            {
              key: Offset.week.toString(),
              text: t('oneWeek'),
              disabled: loading,
            },
            {
              key: Offset.month.toString(),
              text: t('oneMonth'),
              disabled: loading,
            },
          ]}
        />
      </Col>
      <Col className="xs-24 sm-24">
        <Row gutter={[30, 30]} >
          <Col className="xs-24 xl-8 order-xs-3">
            <GaugeState
              id="m-a"
              width={detectingIsMobile() ? 320 : 350}
              height={170}
              gaugeMargin={10}
              title={`${t('movingAverages')} (Moving Averages)`}
              name={t('movingAverages')}
              value={data?.movingAverageState.value}
              loading={loading}
              buyValue={data?.movingAverageState.buyValue ?? 0}
              sellValue={data?.movingAverageState.sellValue ?? 0}
              neutralValue={data?.movingAverageState.neutralValue ?? 0}
              action={data?.movingAverageState.action}
              tooltip={data?.movingAverageState.tooltip}
              hideLabels
            />
          </Col>
          <Col className="xs-24 xl-9 order-xs-0">
            <GaugeState
              id="summary"
              width={detectingIsMobile() ? 320 : 350}
              height={170}
              gaugeMargin={0}
              title={t('summary')}
              name={t('summary')}
              value={data?.summary.value}
              action={data?.summary.action}
              loading={loading}
              buyValue={data?.summary.buyValue ?? 0}
              sellValue={data?.summary.sellValue ?? 0}
              neutralValue={data?.summary.neutralValue ?? 0}
              tooltip={data?.summary.tooltip}
              hideLabels
            />
          </Col>
          <Col className="xs-24 xl-7 order-xs-1">
            <GaugeState
              id="oscillators"
              width={detectingIsMobile() ? 320 : 350}
              height={170}
              gaugeMargin={10}
              title={`${t('oscillators')} (Oscillators)`}
              name={t('oscillators')}
              value={data?.oscillatorState.value}
              loading={loading}
              buyValue={data?.oscillatorState.buyValue ?? 0}
              sellValue={data?.oscillatorState.sellValue ?? 0}
              neutralValue={data?.oscillatorState.neutralValue ?? 0}
              action={data?.oscillatorState.action}
              tooltip={data?.oscillatorState.tooltip}
              hideLabels
            />
          </Col>
          <Col className="xs-24 lg-12 w-100 order-xs-4">
            <Indicators
              type={TradingViewIndicatorType.MovingAverage}
              data={data?.movingAverages ?? []}
            />
          </Col>
          <Col className="xs-24 lg-12 w-100 order-xs-2">
            <Indicators
              type={TradingViewIndicatorType.MovingAverage}
              data={data?.oscillators ?? []}
            />
          </Col>
        </Row>
      </Col>
    </>
  );
};
export default IndicatorsInfo;
