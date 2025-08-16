import { StockChart } from 'highcharts/highstock';
import styles from 'public/styles/app/shared/custom-legends.module.scss';
import { ReactNode, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox } from 'react-kod';
import ChevronDownIcon from './Icons/ChevronDownIcon';
export interface LegendItem {
  key: string;
  name: ReactNode;
  symbolType?: 'circle' | 'square' | 'dash' | 'dot' | 'bullet' | 'check';
  color: string;
  symbolColor?: string;
  seriesIndex: number;
  value?: number | string;
  nameDataLabel?: string;
  labelTitle?: string;
  enabled?: boolean;
  checked?: boolean;
  onEnter?: (idx: number) => void;
  onLeave?: (idx: number) => void;
  onClick?: (idx: number) => void;
  [key: string]:
    | string
    | ReactNode
    | number
    | undefined
    | ((idx: number) => void)
    | boolean
    | undefined;
}
interface CustomLegendsProps {
  chart?: StockChart | null;
  legends: LegendItem[];
  className?: string;
  layout?: 'vertical' | 'horizontal';
  labelDirection?: 'rtl' | 'ltr';
  hasLineThrough?: boolean;
  hasCollapse?: boolean;
  rendererItem?: (item: LegendItem) => ReactNode;
  [key: string]: any;
}
const CustomLegends = ({
  chart,
  legends,
  className,
  layout,
  labelDirection,
  nameDataLabel,
  hasLineThrough = true,
  hasCollapse = false,
  rendererItem,
  ...rest
}: CustomLegendsProps) => {
  const [inActiveLegendIndex, setInActiveLegendIndex] = useState<number[]>([]);
  const { t } = useTranslation();
  const [expandLegends, setExpandLegends] = useState(false);
  const onLegendEnter = (idx: number) => {
    if (legends[idx]?.onEnter) {
      legends[idx]?.onEnter?.(idx);
    } else {
      if (!chart) return;
      chart?.series?.forEach((series) => {
        if (series.index === idx) {
          series.setState('normal');
        } else {
          series.setState('inactive');
        }
      });
    }
  };

  const onLegendLeave = (idx: number) => {
    if (legends[idx]?.onLeave) {
      legends[idx]?.onLeave?.(idx);
    } else {
      if (!chart) return;
      chart?.series?.forEach((series) => {
        series.setState('normal');
      });
    }
  };
  const handleCollapse = () => {
    setExpandLegends(!expandLegends);
  };
  const onClick = (idx: number) => {
    if (legends[idx]?.onClick) {
      legends[idx]?.onClick?.(idx);
      if (inActiveLegendIndex.some((c) => c === idx))
        setInActiveLegendIndex(inActiveLegendIndex.filter((c) => c !== idx));
      else setInActiveLegendIndex((s) => [...s, idx]);
    } else {
      if (!chart) return;
      chart?.series?.forEach((series) => {
        if (series.index === idx) {
          series.setState(
            inActiveLegendIndex.some((c) => c === idx) ? 'normal' : 'inactive'
          );
          if (inActiveLegendIndex.some((c) => c !== idx))
            setInActiveLegendIndex((s) => [...s, idx]);
        }
      });
    }
  };
  useEffect(() => {
    if (legends.some((c) => c.active))
      setInActiveLegendIndex(
        legends.filter((c) => c.active === false).map((x) => x.seriesIndex)
      );
  }, [legends]);
  const displayedLegends =
    hasCollapse && !expandLegends ? legends.slice(0, 5) : legends;

  return (
    <div
      className={`${styles['custom-legends']}${
        className ? ` ${className}` : ''
      }${layout ? ` ${styles[layout]}` : ''}`}
      {...rest}
    >
      {displayedLegends.map(
        (x, idx) =>
          (x.enabled ?? true) && (
            <span
              key={x.key}
              id="legend-items"
              className={`${
                x.symbolType === 'check' ? styles.check_legend : styles.legend
              } ${x.symbolType ? x.symbolType : ''} ${
                hasLineThrough && inActiveLegendIndex.some((c) => c === idx)
                  ? 'inactive'
                  : ''
              } `}
              style={
                {
                  color: x.color,
                  cursor: x.onClick || x.onEnter ? 'pointer' : 'initial',
                  '--bgCheck': x.color,
                } as React.CSSProperties
              }
              onMouseLeave={() => onLegendLeave(idx)}
              onMouseEnter={() => onLegendEnter(idx)}
              onClick={() => onClick(idx)}
              data-index={idx}
              {...(nameDataLabel
                ? { [`data-${nameDataLabel}`]: x?.[nameDataLabel] }
                : {})}
                data-testid={`legend-${x.name}`}
            >
              {rendererItem ? (
                rendererItem(x)
              ) : (
                <>
                  <span className={styles.wrapper_label_symbol}>
                    {x.symbolType ? (
                      x.symbolType === 'check' ? (
                        <Checkbox
                          onChange={() => {}}
                          onClick={() => onClick(idx)}
                          className={`${styles.check_style} `}
                          checked={x.checked}
                        />
                      ) : (
                        <span
                          style={
                            x.symbolType === 'bullet' ||
                            x.symbolType === 'dash' ||
                            x.symbolType === 'dot'
                              ? { borderColor: x.color }
                              : { backgroundColor: x.symbolColor ?? x.color }
                          }
                          className={`${styles.symbol} ${x.symbolType}`}
                        ></span>
                      )
                    ) : null}
                    <span
                      className={styles.name}
                      dir={labelDirection}
                      title={
                        (x.labelTitle ?? typeof x.name === 'string')
                          ? x.name?.toString()
                          : undefined
                      }
                    >
                      {x.name}
                    </span>
                  </span>
                  {x.value && (
                    <span className={`${styles.value} init-color`}>
                      {x.value}
                    </span>
                  )}
                </>
              )}
            </span>
          )
      )}
      {hasCollapse && !expandLegends ? (
        <span onClick={handleCollapse} className={styles.more}>
          {t('showMore')}
          <ChevronDownIcon color={`var(--blue)`} size={16} />
        </span>
      ) : null}
    </div>
  );
};
export default CustomLegends;
