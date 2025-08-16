import { useTranslation } from 'react-i18next';

import { toPersianDate } from 'helpers/utils/date';
import styles from 'public/styles/app/shared/market-timeline.module.scss';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { TMarketTimeLine, TStatus } from '../Models';

const oneMinute = 60_000;
const MarketTimeLine = ({
  data,
  status,
  disableTradingDaysText,
  renderHeader,
}: {
  data: TMarketTimeLine | null | undefined;
  status: TStatus;
  disableTradingDaysText?: boolean;
  renderHeader?: ({
    isEndOfConsultationTime,
  }: {
    isEndOfConsultationTime: boolean;
  }) => ReactNode;
}) => {
  if (!data?.preOpening) return null;
  const [isFirstTime, setIsFirstTime] = useState(true);
  const [currentTime, setCurrentTime] = useState<number>(new Date().getTime());

  const { t } = useTranslation();
  const color =
    status?.color?.toLowerCase() === 'red' ? 'var(--red)' : 'var(--green)';
  const convertToPersianDate = (date: string | number) => {
    return toPersianDate(date as string, {
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  const endOfConsultation = new Date(data.endOfConsultation).getTime();
  const continuousTrading = new Date(data.continuousTrading).getTime();
  const preOpening = new Date(data.preOpening).getTime();
  const isEndOfConsultationTime = currentTime >= endOfConsultation;
  const isStartOfPreOpening = preOpening >= currentTime;
  const isStop = status?.color?.toLowerCase() === 'red';
  const isPreOpeningTime = currentTime <= continuousTrading;

  const manipulateData = useMemo(() => {
    return [
      {
        startTime: convertToPersianDate(data.preOpening),
        label: t('preOpening'),
      },
      {
        label: (
          <div style={{ color: color }} className={styles['status-instrument']}>
            <span>{status?.title.split('-')[0]}</span>
            {status?.title.split('-')[1] && ' | '}
            <span>{status?.title.split('-')[1]}</span>
          </div>
        ),
        startTime: convertToPersianDate(data.continuousTrading),
        closeTimeLine: (
          <div className={styles['close-timeLine']}>
            {disableTradingDaysText ? (
              <></>
            ) : (
              <span className={styles['close-timeLine-text']}>
                {/* <InfoTooltip title="Lorem ipsum" /> */}
                {`${t('days')} ${t('trades')}: ${t('saturday')} ${t('till')} ${t('wednesday')}`}
              </span>
            )}
            <span className={styles['date_label']}>
              {convertToPersianDate(data.endOfConsultation)}
            </span>
          </div>
        ),
      },
    ];
  }, []);

  const handleReturnPosition = () => {
    if (isStop || isStartOfPreOpening) return 0;
    if (isEndOfConsultationTime) return 100;
    const endActivePartTime = isPreOpeningTime
      ? continuousTrading
      : endOfConsultation;
    const startActivePartTime = isPreOpeningTime
      ? preOpening
      : continuousTrading;
    const activeTrades = endActivePartTime - startActivePartTime;
    const leftUntil = endActivePartTime - currentTime;
    const distanceTraveled = activeTrades - leftUntil;
    const distanceTraveledPercentage = (distanceTraveled / activeTrades) * 100;
    return Math.min(100, distanceTraveledPercentage);
  };

  useEffect(() => {
    if (isEndOfConsultationTime && isStop) return;
    const currentSecond = new Date().getSeconds() * 1000;
    const intervalId = setInterval(
      () => {
        setIsFirstTime(false);
        setCurrentTime((prevTime) => prevTime + oneMinute);
      },
      isFirstTime ? oneMinute - currentSecond : oneMinute
    );
    return () => clearInterval(intervalId);
  }, [isFirstTime]);

  return (
    <div className={styles.wrapper}>
      {renderHeader?.({ isEndOfConsultationTime })}
      <div className={styles['market_timeLine']}>
        <div
          className={`${styles['wrapperItems']} ${styles['custom-scrollBar']}`}
        >
          {manipulateData.map((item, index) => {
            const preOpeningElement = index === 0;
            return (
              <div
                className={`${styles['item']} ${index === 0 ? styles['pre_opening'] : styles['opening']}`}
                key={index}
              >
                <div className={styles.closeTimeLine}>
                  <div className={styles['label_wrapper']}>
                    <span className={styles['date_label']}>
                      {item.startTime}
                    </span>
                    <span className={styles['text_label']}>{item.label}</span>
                  </div>
                  {item.closeTimeLine}
                </div>
                <div
                  className={styles['line']}
                  style={{ background: index === 1 ? color : undefined }}
                >
                  <div
                    className={styles['active-bar']}
                    style={{
                      right: `${handleReturnPosition() >= 100 ? 100 : handleReturnPosition()}%`,
                      opacity: isPreOpeningTime
                        ? preOpeningElement
                          ? 1
                          : 0
                        : preOpeningElement
                          ? 0
                          : 1,
                    }}
                  >
                    <span
                      className={`${styles['tick']} ${isEndOfConsultationTime ? styles['tick_end'] : ''}`}
                      style={{
                        backgroundColor:
                          isEndOfConsultationTime || isStartOfPreOpening
                            ? 'gray'
                            : isPreOpeningTime
                              ? 'var(--orange)'
                              : 'var(--greenActive)',
                      }}
                      title={
                        handleReturnPosition() >= 100
                          ? convertToPersianDate(data.endOfConsultation)!
                          : convertToPersianDate(currentTime)!
                      }
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default MarketTimeLine;
