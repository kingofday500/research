import config from 'config';
import screenShot from 'helpers/utils/screenShot';
import {
  convertToPageUrl,
  formatNumber,
  mergeClass,
} from 'helpers/utils/string';
import HighchartsMore from 'highcharts/highcharts-more';
import highstock, {
  AxisLabelsFormatterContextObject,
  Chart,
  chart,
} from 'highcharts/highstock';
import { ArrowSwapHorizontal, Camera, Maximize2, Minus } from 'iconsax-react';
import ChartContainer from 'modules/Shared/Components/ChartContainer';
import CustomSharing from 'modules/Shared/Components/CustomSharing';
import EmptyListWithAction from 'modules/Shared/Components/EmptyListWithAction';
import useBubbleData from 'modules/Tools/MarketMap/Hooks/useBubbleData';
import { MainContext } from 'modules/Tools/MarketMap/context';
import { DataItem } from 'modules/Tools/MarketMap/model';
import styles from 'public/styles/app/tools/market-map/bubble.module.scss';
import {
  MouseEvent,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Button, FullScreen, Spinner } from 'react-kod';
import Tooltip from '../Tooltip';
import Legends from './Legends';

const BubbleChart = forwardRef(
  (
    {
      title,
      swapAxis,
      originalData,
      selectDataItem,
    }: {
      title: string;
      swapAxis: () => void;
      originalData: DataItem[];
      selectDataItem: (data: DataItem | null) => void;
    },
    ref
  ) => {
    //const chartRef = useRef<any>(null);
    const {
      chartRef,
      handleOpenFilterModalByCheckAuth,
      hoveredDataSetter,
      showCaseOptions,
      bubble,
    } = useContext(MainContext);
    const isTooltipVisible = useRef<boolean>(true);
    const yNavigator = useRef<Chart>();
    const { t } = useTranslation();

    const { loading, data, maxSize } = useBubbleData({
      originalData,
    });
    const handleHover = useCallback((point: any) => {
      if (!isTooltipVisible.current) return;
      const w = window.outerWidth;
      const h = window.outerHeight;
      let p1 = w / 2 - 175 - 40;
      let p2 = w / 2 + 175 + 40;
      const { target } = point;
      const x = target.clientX ?? 0;
      let y = target.dlBox.y ?? 0;
      const chartRect = document
        .getElementById('bubble-chart')
        ?.getBoundingClientRect();

      y += chartRect?.top ?? 0;
      let p: 'center' | 'left' | 'right' = 'center';
      const yCondition = (chartRect?.height ?? 0) - target.dlBox.y < 200;
      if (x > p1 && x < p2 && yCondition) {
        if (x > w / 2) p = 'left';
        else p = 'right';
      }
      hoveredDataSetter?.current?.({
        position: p,
        data: {
          instrumentIsin: target.instrumentIsin,
          instrumentName: target.instrumentName,
          sectorName: target.sectorName,
          icon: target.icon,
          lastPrice: target.lastPrice,
          lastPriceChangePercent: target.lastPriceChangePercent,
          pageUrl: convertToPageUrl(target.pageUrl),
          closingPriceYesterday: target.closingPriceYesterday,
          alt: target.alt,
        },
      });
    }, []);
    const handleClick = (point: any) => {
      selectDataItem(point);
    };
    function axisFormatter(this: AxisLabelsFormatterContextObject) {
      const key = `${this.axis.isXAxis ? 'x' : 'y'}Key`;
      const dataProp = bubble[key as keyof typeof bubble];
      if (dataProp === 'bubbleLegend') {
        return `${this.value}`;
      } else {
        let opt = showCaseOptions.find((x) => x.key === dataProp);
        if (!opt) return '';
        if (opt.isPercent) return `${this.value}%`;
        else return `${formatNumber(this.value as number, { prefix: '' })}`;
      }
    }
    const [isFullScreen, setToggle] = useState(false);

    const handleToggleFullScreen = () => {
      setToggle((prev) => !prev);
    };

    const toggleTooltip = (e: MouseEvent, isVisible: boolean) => {
      isTooltipVisible.current = isVisible;
      if (!isVisible)
        hoveredDataSetter?.current?.({ position: 'center', data: null });
    };
    useEffect(() => {
      HighchartsMore(highstock);
    }, []);
    useEffect(() => {
      if (!data.some((s) => !!s.items.length)) return;
      chartRef.current = chart({
        chart: {
          renderTo: 'bubble-chart',
          backgroundColor: 'var(--bg)',
          type: 'bubble',
          spacingTop: 80,
          spacingBottom: 0,
          spacingRight: 35,
          marginBottom: 0,
          animation: false,
          // height: wrapper.current?.clientHeight! - 130,
          style: {
            fontFamily: 'inherit',
          },
          zooming: {
            mouseWheel: {
              enabled: false,
            },
          },
        },
        colors: data.map((x) => x.color),
        rangeSelector: {
          enabled: false,
        },
        yAxis: {
          startOnTick: false,
          endOnTick: true,
          opposite: false,
          title: undefined,
          // min: chartData?.items.slice().sort((a: any, b: any) => a.value - b.value)[0]?.value,
          // max: chartData?.items.slice().sort((a: any, b: any) => a.value - b.value).at(-1)?.value!,
          labels: {
            formatter: axisFormatter,
            style: {
              fontSize: '13px',
            },
          },
        },
        title: undefined,
        xAxis: {
          endOnTick: true,
          startOnTick: true,
          labels: {
            formatter: axisFormatter,
            style: {
              fontSize: '13px',
            },
            y: 20,
          },
          tickColor: 'transparent',
          lineColor: 'var(--border)',
        },
        legend: {
          enabled: false,
        },
        tooltip: {
          enabled: false,
        },
        scrollbar: {
          enabled: false,
        },
        navigator: {
          enabled: true,
          top: 10,
          height: 26,
          outlineColor: 'transparent',
          maskFill: 'rgba(213, 241, 255, .7)',
          xAxis: {
            gridLineColor: 'transparent',
            labels: {
              enabled: false,
            },
          },
          series: data.map((s) => ({
            lineWidth: 2,
            color: s.color,
            data: s.items.map((d) => [d.x, d.z]),
          })),
        } as any,
        plotOptions: {
          bubble: {
            animation: false,
            maxSize: maxSize,
            dataLabels: {
              enabled: true,
              //format: '{point.name}', // Customize the label format as needed
              formatter: function () {
                const p = this.point as any;
                var tempElement = document.createElement('span');
                tempElement.style.visibility = 'hidden';
                tempElement.style.position = 'absolute';
                tempElement.style.whiteSpace = 'nowrap';
                tempElement.innerHTML = p.name;
                document.body.appendChild(tempElement);
                var labelWidth = tempElement.offsetWidth;
                document.body.removeChild(tempElement);
                if (p.marker.radius * 2 < labelWidth) {
                  return '';
                } else {
                  return p.name; // Customize the label format as needed
                }
              },
              style: {
                textOutline: 'none',
                fontWeight: 'normal',
              },
            },
            point: {
              events: {
                click: function (e: any) {
                  e.stopPropagation();
                  if ((this.options as any).pageUrl === null) return;
                  handleClick(this.options);
                },
                mouseOver: handleHover,
              },
            },
          },
        },
        credits: {
          enabled: false,
        },
        series: data.map((x) => ({
          type: 'bubble',
          name: x.name,
          data: x.items,
        })),
        responsive: {
          rules: [
            {
              condition: { maxWidth: config.breakpoints.xl },
              chartOptions: {
                chart: {
                  spacingRight: 0,
                  spacingTop: 10,
                },
                navigator: {
                  enabled: false,
                },
              },
            },
          ],
        },
      });

      yNavigator.current = chart({
        chart: {
          inverted: true,
          renderTo: 'y-navigator',
          width: '100%',
        },
        rangeSelector: {
          enabled: false,
        },
        credits: {
          enabled: false,
        },
        scrollbar: {
          enabled: false,
        },
        xAxis: {
          min: chartRef.current.yAxis[0].min,
          max: chartRef.current.yAxis[0].max,
          reversed: false,
          visible: false,
          events: {
            setExtremes: function (e) {
              chartRef.current.yAxis[0].setExtremes(e.min, e.max, true, false);
            },
          },
        },
        title: {
          text: '',
        },
        yAxis: {
          visible: false,
        },
        navigator: {
          enabled: true,
          height: 26,
          maskFill: 'rgba(213, 241, 255, .7)',
          outlineColor: 'transparent',
          xAxis: {
            reversed: false,
            gridLineColor: 'transparent',
            labels: {
              enabled: false,
            },
          },
          series: data.map((s) => ({
            lineWidth: 2,
            color: s.color,
            data: s.items.map((d) => [d.y, d.z]).sort((a, b) => a[0] - b[0]),
          })),
        },
      });
    }, [data]);
    return (
      <FullScreen
        id="bubble"
        className={mergeClass([loading, 'center'], styles.bubble)}
        isFullScreen={isFullScreen}
      >
        {!loading &&
          (!data.some((s) => !!s.items.length) ? (
            <EmptyListWithAction
              onClick={handleOpenFilterModalByCheckAuth}
              text={t('noSearchResultFound')}
            />
          ) : (
            <>
              <div
                id="chart-container"
                onMouseEnter={(e) => toggleTooltip(e, true)}
                onMouseLeave={(e) => toggleTooltip(e, false)}
              >
                <ChartContainer
                  id="bubble-chart"
                  className={styles['bubble-chart']}
                  height={'calc(100dvh - 185px)'}
                  mobileHeight={'calc(100dvh - 325px)'}
                  noData={!data.some((s) => !!s.items.length)}
                  loading={loading}
                />
                <Tooltip />
              </div>
              <div id="y-navigator" className={styles['y-navigator']}></div>
              <div className="only-desktop">
                {data.some((s) => !!s.items.length) && (
                  <span className={styles.swap} onClick={swapAxis}>
                    X{' '}
                    {loading ? (
                      <Spinner size={'small'} />
                    ) : (
                      <ArrowSwapHorizontal
                        size={24}
                        color={'var(--text)'}
                        strokeWidth={1}
                      />
                    )}{' '}
                    Y
                  </span>
                )}
              </div>
              <div id="toolbar" className={styles.toolbar}>
                <Legends />
                <div className={styles.actions}>
                  <Button
                    variant="ghost"
                    onClick={() => screenShot(chartRef.current?.canvas)}
                    className={styles['toolbar-wrapper-icon']}
                  >
                    <Camera size={18} />
                  </Button>
                  <Button
                    variant="ghost"
                    className={styles['toolbar-wrapper-icon']}
                  >
                    <CustomSharing
                      title={title ?? ''}
                      description={title ?? ''}
                      hasHardText
                    />
                  </Button>
                  <Button
                    id="max-full-screen"
                    className={mergeClass(
                      styles['toolbar-wrapper-icon'],
                      styles['max-full-screen']
                    )}
                    variant="ghost"
                    onClick={handleToggleFullScreen}
                    ariaLabel={t('maximize')}
                  >
                    <Maximize2 size={18} />
                  </Button>
                  <Button
                    id="min-full-screen"
                    className={mergeClass(
                      styles['toolbar-wrapper-icon'],
                      styles['min-full-screen']
                    )}
                    variant="ghost"
                    onClick={handleToggleFullScreen}
                    ariaLabel={t('minimize')}
                  >
                    <Minus size={18} />
                  </Button>
                </div>
              </div>
            </>
          ))}
      </FullScreen>
    );
  }
);
export default BubbleChart;
