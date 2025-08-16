import colors from 'config/colors';
import { convertHexToRGBA } from 'helpers/utils/color';
import screenShot from 'helpers/utils/screenShot';
import {
  formatNumber,
  mergeClass,
  thousondSeparator,
} from 'helpers/utils/string';
import { Camera, Maximize2, Minus } from 'iconsax-react';
import CustomSharing from 'modules/Shared/Components/CustomSharing';
import EmptyListWithAction from 'modules/Shared/Components/EmptyListWithAction';
import { default as SharedContext } from 'modules/Shared/Context';
import useHeatMapData from 'modules/Option/MarketMap/Hooks/useHeatMapData';
import MainContext from 'modules/Option/MarketMap/Contexts/MainContext';
// import {
//   DataItem,
//   Instrument_Fund_Type,
//   Market_Capital_Size,
//   Type_Category_Id,
// } from 'modules/Tools/MarketMap/model';
import styles from 'public/styles/app/option/market-map/heatmap.module.scss';
import {
  MouseEvent,
  forwardRef,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Chart as ChartComponent } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Button, FullScreen, Spinner } from 'react-kod';
import Tooltip from '../Tooltip';
import Legends from './Legends';
import { TDataItem } from '../../Models';
const GRAND_PARENT_NAME = 'industryName';
const PARENT_NAME = 'symbol';
const ID = 'optionIsin';
interface IHeatMapProps {
  pageTitle?: string;
  includeLastPrice: boolean;
  isShowCaseInPercent?: boolean;
  showCaseDecimalLength?: number;
  originalData: TDataItem[];
  selectDataItem: (data: TDataItem | null) => void;
}
const HeatMap = forwardRef<any, IHeatMapProps>((props: IHeatMapProps, ref) => {
  const {
    chartRef,
    handleOpenFilterModalByCheckAuth,
    hoveredDataSetter,
    filters,
    heatMap,
  } = useContext(MainContext);
  const { font, theme } = useContext(SharedContext);
  const { t } = useTranslation();
  const isTooltipVisible = useRef<boolean>(false);
  const [selectedIndustry, selectIndustry] = useState<string>('');
  const [selectedSymbol, selectSymbol] = useState<string>('');
  const { loading, data } = useHeatMapData({
    originalData: props.originalData,
  });
  const [isFullScreen, setToggle] = useState(false);
  const breadCrumbItems: any[] = useMemo(() => {
    let items: any[] = [
      {
        key: 'home',
        label: t('home'),
      },
    ];
    if (selectedIndustry)
      items.push({
        key: selectedIndustry,
        label: selectedIndustry,
      });
    if (selectedSymbol)
      items.push({
        key: selectedSymbol,
        label: selectedSymbol,
      });
    return items;
  }, [selectedIndustry, selectedSymbol]);
  const groups: string[] = useMemo(() => {
    if (selectedSymbol) return [ID];
    else if (selectedIndustry) return [PARENT_NAME, ID];
    else return [GRAND_PARENT_NAME, PARENT_NAME, ID];
  }, [selectedIndustry, selectedSymbol]);
  const requiredHeight = useMemo(() => {
    let h = 20;
    if (props.includeLastPrice) h += 20;
    return h;
  }, [props.includeLastPrice]);
  const formatLabelSigns = useCallback((lbl: string): string => {
    if (!lbl) return lbl;
    for (let char of ['K', 'M', 'B', 'T'].filter((c) => lbl.includes(c))) {
      lbl = lbl.replace(char, '').trim() + char;
    }
    if (~lbl.indexOf('-')) {
      lbl = lbl.replace('-', '') + '-';
    }
    return lbl;
  }, []);
  const handleLabels = useCallback(
    (lbls: string[], w: number): string | string[] => {
      let max = Math.max(...lbls.map((x) => x.length));
      let requiredWidth = 6 * max;
      if (w < requiredWidth) return '';
      return lbls;
    },
    []
  );
  const handleToggleFullScreen = () => {
    setToggle((prev) => !prev);
  };

  const handleRollBack = (idx: number) => {
    //updateData();
    switch (idx) {
      case 1:
        selectSymbol('');
        break;
      default:
        selectSymbol('');
        selectIndustry('');
        break;
    }
  };
  const toggleTooltip = (e: MouseEvent, isVisible: boolean) => {
    isTooltipVisible.current = isVisible;
    if (!isVisible)
      hoveredDataSetter?.current?.({ position: 'center', data: null });
  };
  const emptyText = useMemo(() => {
    // const typeFilter = filters.find((f) => f.id === Type_Category_Id);
    // if (
    //   heatMap.size?.key === Market_Capital_Size &&
    //   typeFilter &&
    //   typeFilter.value
    // ) {
    //   const values = JSON.parse(typeFilter.value);
    //   if (values.some((v: string) => v !== Instrument_Fund_Type)) {
    //     return <Trans i18nKey="noSearchResultFoundAndFixedIncomeBonds" />;
    //   }
    // }
    return t('noSearchResultFound');
  }, [filters, heatMap.size?.key]);
  const chartData = useMemo(
    () =>
      data.filter(
        (x) =>
          (!selectedIndustry || selectedIndustry === x.industryName) &&
          (!selectedSymbol || x.symbol === selectedSymbol)
      ),
    [data, selectedIndustry, selectedSymbol]
  );
  return (
    <FullScreen
      isFullScreen={isFullScreen}
      id="heat-map"
      className={mergeClass(styles['heat-map'], [loading, 'center'])}
    >
      {loading ? (
        <Spinner />
      ) : !chartData.length && filters.length ? (
        <EmptyListWithAction
          onClick={handleOpenFilterModalByCheckAuth}
          text={emptyText}
        />
      ) : (
        <>
          {!!selectedIndustry || !!selectedSymbol ? (
            <Breadcrumb
              className={'chart-breadcrumb'}
              items={breadCrumbItems.map((x: any, idx) => ({
                key: x.key,
                label: (
                  <Button
                    size="small"
                    variant="link"
                    onClick={() => handleRollBack(idx)}
                  >
                    {x.label}
                  </Button>
                ),
              }))}
            />
          ) : null}
          <div
            id="chart-container"
            onMouseEnter={(e) => toggleTooltip(e, true)}
            onMouseLeave={(e) => toggleTooltip(e, false)}
          >
            <ChartComponent
              ref={chartRef}
              type="treemap"
              width="100%"
              height={'100%'}
              data={{
                datasets: [
                  {
                    type: 'treemap',
                    data: undefined,
                    tree: chartData,
                    key: 'value',
                    rtl: false,
                    borderColor: colors[theme].bg,
                    borderWidth: 0,
                    spacing: 1,
                    groups: groups,
                    hoverBackgroundColor(ctx, options) {
                      var item = ctx.dataset.data[ctx.dataIndex];
                      if (!item || !item.g) {
                        return colors[theme].bg;
                      }
                      let tileAlphaColor = convertHexToRGBA(
                        (ctx as any).element.options.backgroundColor,
                        80
                      );
                      if (selectedSymbol) {
                        return tileAlphaColor;
                      } else {
                        switch (item.l) {
                          case 0:
                            return;
                          case 1:
                            return colors[theme].text;
                          default:
                            return tileAlphaColor;
                        }
                      }
                    },
                    //hoverBorderWidth: 3,
                    backgroundColor: function (ctx) {
                      var item = ctx.dataset.data[ctx.dataIndex];
                      const tree = ctx.dataset.tree as any;
                      if (!item || !item.g) {
                        return colors[theme].bg;
                      }
                      if (selectedSymbol) {
                        const p = tree.find(
                          (x: any) => x.optionIsin === item.g
                        );
                        return p?.color;
                      } else if (selectedIndustry) {
                        switch (item.l) {
                          case 0:
                            return colors[theme].bg; //sectorsColor[item.g as string];
                          default:
                            const p = tree.find(
                              (x: any) => x.optionIsin === item.g
                            );
                            return p?.color;
                        }
                      } else {
                        switch (item.l) {
                          case 0:
                            switch (item.g) {
                              default:
                                return colors[theme].disabledBg;
                            }
                          case 1:
                            return colors[theme].bg; //sectorsColor[item.g as string];
                          default:
                            const p = tree.find(
                              (x: any) => x.optionIsin === item.g
                            );
                            return p?.color;
                        }
                      }
                    },
                    captions: {
                      display: true,
                      align: function (ctx) {
                        var item = ctx.dataset.data[ctx.dataIndex];
                        switch (item.l) {
                          case 1:
                            return 'right';
                          default:
                            return 'center';
                        }
                      },
                      font: function (ctx: any) {
                        const item = ctx.dataset.data[ctx.dataIndex];
                        return {
                          family: font,
                          weight: !selectedIndustry && item.l === 0 ? 700 : 400,
                        };
                      } as any,
                      padding: 2,
                      hoverColor: function (ctx) {
                        var item = ctx.dataset.data[ctx.dataIndex];
                        if (selectedSymbol) {
                          return;
                        } else {
                          switch (item.l) {
                            case 0:
                              return;
                            default:
                              return colors[theme].bg;
                          }
                        }
                      },
                      color: function (ctx) {
                        var item = ctx.dataset.data[ctx.dataIndex];
                        if (selectedSymbol) {
                          return colors[theme].bg;
                        } else {
                          switch (item.l) {
                            case 1:
                              return colors[theme].text;
                            default:
                              return colors[theme].text;
                          }
                        }
                      },
                      formatter(ctx) {
                        if (ctx.type !== 'data' || !ctx.raw.g) return '';
                        const eachCharLength = 7;
                        let maxCharSize = ctx.raw.w / eachCharLength;

                        if (maxCharSize >= ctx.raw.g.length + 1)
                          return ctx.raw.g;
                        else {
                          return ctx.raw.g.slice(0, maxCharSize);
                        }
                      },
                    },
                    labels: {
                      display: true,
                      align: 'center',
                      padding: 0,
                      font: {
                        family: font,
                      },
                      color: colors[theme].bg,
                      formatter(ctx, options) {
                        let item = ctx.dataset.data[ctx.dataIndex];
                        if (!item) {
                          return;
                        }
                        let point = (ctx.dataset.tree as any).find(
                          (x: any) => x.optionIsin === ctx.raw.g?.toString()
                        );
                        const name = point?.name;
                        if (item.h < requiredHeight) {
                          return handleLabels([name ?? ''], item.w);
                        }
                        let lbls: string[] = [name ?? ''];
                        if (
                          typeof point?.showCaseValue !== 'undefined' &&
                          point?.showCaseValue !== null
                        ) {
                          let lbl = '';
                          if (props.isShowCaseInPercent) {
                            lbl = `${thousondSeparator(point?.showCaseValue, {
                              suffix: '%',
                              decimalLength: props.showCaseDecimalLength,
                            })}`;
                          } else if (typeof point?.showCaseValue === 'number') {
                            lbl = `${formatNumber(point?.showCaseValue, {
                              prefix: '',
                            })}`;
                          } else {
                            lbl = point?.showCaseValue;
                          }
                          lbls.push(formatLabelSigns(lbl));
                        }
                        if (props.includeLastPrice) {
                          lbls.push(thousondSeparator(point?.lastPrice));
                        }
                        return handleLabels(lbls, item.w);
                      },
                    },
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                animation: {
                  duration: 0,
                },
                onClick(event, elements) {
                  try {
                    //updateData();
                    const dataset = (this as any).data?.datasets[0];
                    if (selectedSymbol) {
                      const item: any = dataset?.data[elements[0].index];
                      if (
                        data?.find((x) => x.optionIsin === item.g)?.pageUrl ===
                        null
                      ) {
                        return;
                      }
                      props.selectDataItem(
                        dataset?.tree?.find(
                          (x: any) => x.optionIsin === item.g
                        ) ?? null
                      );
                    } else if (selectedIndustry) {
                      const sectorItem: any = dataset.data[elements[0].index];
                      if (!sectorItem) return;
                      selectSymbol(sectorItem.g);
                    } else {
                      if (elements.length < 2) return;
                      const industryItem: any = dataset.data[elements[0].index];
                      const sectorItem: any = dataset.data[elements[1].index];
                      if (!industryItem || !sectorItem) return;
                      selectIndustry(industryItem.g);
                      selectSymbol(sectorItem.g);
                    }
                  } catch (err) {
                    console.log(err);
                  }
                },
                onHover(event, elements) {
                  if (!isTooltipVisible.current) return;
                  let idx: number = -1;
                  if (selectedSymbol) {
                    if (elements.length === 1) idx = elements[0].index;
                  } else {
                    if (elements.length === 3) idx = elements[2].index;
                  }
                  if (~idx) {
                    const dataset = (this as any).data?.datasets[0];
                    const item: any = dataset.data[idx];
                    const w = window.outerWidth;
                    const h = window.outerHeight;
                    let p1 = w / 2 - 175 - 40;
                    let p2 = w / 2 + 175 + 40;
                    const x = event.x ?? 0;
                    const y = event.y ?? 0;
                    let p: 'center' | 'left' | 'right' = 'center';
                    if (x > p1 && x < p2 && y > h - 300) {
                      if (x > w / 2) p = 'left';
                      else p = 'right';
                    }
                    hoveredDataSetter?.current?.({
                      data:
                        dataset.tree.find(
                          (x: any) => x.optionIsin === item.g
                        ) ?? null,
                      position: p,
                    });
                  }
                },
                plugins: {
                  legend: {
                    display: false,
                  },
                  tooltip: {
                    enabled: false,
                  },
                },
              }}
            />
            <Tooltip />
          </div>
          <div id="toolbar" className={styles.toolbar}>
            <Legends />
            <div className={styles.actions}>
              <Button
                size="small"
                variant="square"
                className={styles['toolbar-wrapper-icon']}
              >
                <Camera
                  onClick={() => screenShot(chartRef.current.canvas)}
                  size={18}
                />
              </Button>
              <Button
                size="small"
                variant="square"
                className={styles['toolbar-wrapper-icon']}
              >
                <CustomSharing
                  title={props.pageTitle ?? ''}
                  description={props.pageTitle ?? ''}
                  hasHardText
                />
              </Button>
              <Button
                size="small"
                id="max-full-screen"
                className={mergeClass(
                  styles['toolbar-wrapper-icon'],
                  styles['max-full-screen']
                )}
                variant="square"
                onClick={handleToggleFullScreen}
                ariaLabel={t('maximize')}
              >
                <Maximize2 size={18} />
              </Button>
              <Button
                size="small"
                id="min-full-screen"
                className={mergeClass(
                  styles['toolbar-wrapper-icon'],
                  styles['min-full-screen']
                )}
                variant="square"
                onClick={handleToggleFullScreen}
                ariaLabel={t('minimize')}
              >
                <Minus size={18} />
              </Button>
            </div>
          </div>
        </>
      )}
    </FullScreen>
  );
});
export default HeatMap;
