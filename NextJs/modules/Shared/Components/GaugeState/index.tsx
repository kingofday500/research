import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import Empty from 'modules/Shared/Components/Empty';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import { IndicatorAction } from 'modules/Stock/Details/Models';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/stock/details/gauge-state.module.scss';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Gauge from './Gauge';

interface GaugeProps {
  id: string;
  loading?: boolean;
  name?: string;
  value?: number;
  buyValue?: number;
  sellValue?: number;
  neutralValue?: number;
  width?: number;
  height?: number;
  action?: IndicatorAction;
  hideLabels?: boolean;
  gaugeMargin?: number | number[];
  titleComponent?: keyof JSX.IntrinsicElements;
  title?: ReactNode;
  tooltip?: string;
  href?: string;
}
const GaugeState = ({
  id,
  action,
  height,
  width,
  loading = false,
  name,
  value,
  buyValue,
  sellValue,
  neutralValue,
  gaugeMargin,
  hideLabels,
  title,
  titleComponent = 'h2',
  tooltip,
  href,
}: GaugeProps) => {
  const { t } = useTranslation();
  const TitleWrapper = titleComponent;
  const router = useRouter();
  return (
    <div
      className={mergeClass(styles['gauge-container'], [
        !hideLabels,
        styles['gauge_container_by_label'],
      ])}
      id={id}
      style={{ maxWidth: width }}
    >
      {title ? (
        <TitleWrapper
          className={styles['title']}
          onClick={href ? () => router.push(href) : undefined}
        >
          {title}
          {!!tooltip && <InfoTooltip title={tooltip} />}
        </TitleWrapper>
      ) : null}

      {!loading && typeof value === 'undefined' ? (
        <Empty text={t('thereIsNoData')} />
      ) : (
        <Gauge
          width={width}
          size={'150%'}
          center={['50%', '80%']}
          height={height}
          name={name}
          id={`gauge-chart-${id}`}
          loading={loading}
          value={value}
          action={action}
          margin={gaugeMargin}
        />
      )}

      {!loading && typeof value !== 'undefined' && (
        <>
          <div
            className={styles['values']}
            // style={{ width: width ? `${width - 45}px` : `calc(100% - 30px)` }}
          >
            <label className={styles.buy}>
              {t('buy')}: <span>{thousondSeparator(buyValue)}</span>
            </label>
            <label className={styles.neutral}>
              {t('neutral')}: <span>{thousondSeparator(neutralValue)}</span>
            </label>
            <label className={styles.sell}>
              {t('sell')}: <span>{thousondSeparator(sellValue)}</span>
            </label>
          </div>

          {!hideLabels ? (
            <>
              <label className={`${styles.lbl} ${styles['lbl-0']}`}>
                {t('strongSell')}
              </label>
              <label className={`${styles.lbl} ${styles['lbl-1']}`}>
                {t('sell')}
              </label>
              <label className={`${styles.lbl} ${styles['lbl-2']}`}>
                {t('neutral')}
              </label>
              <label className={`${styles.lbl} ${styles['lbl-3']}`}>
                {t('buy')}
              </label>
              <label className={`${styles.lbl} ${styles['lbl-4']}`}>
                {t('strongBuy')}
              </label>
            </>
          ) : null}
        </>
      )}
    </div>
  );
};
export default GaugeState;
