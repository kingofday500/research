import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import { TBaseInfo, TDataItem, THoveredData } from '../Models';
import {
  Dispatch,
  SetStateAction,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import useQSFilters2 from 'modules/Shared/Hooks/useQSFilters2';
import { TFilter } from 'modules/Shared/Models/Screener2';
import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import useHeatMapControl from '../Hooks/useHeatMapControl';
import useControl from '../Hooks/useControl';
import LiveContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import MainContext from '../Contexts/MainContext';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/option/market-map/index.module.scss';
import Actions from './Actions.mobile';
import ModeSwitcher from './ModeSwitcher';
import QuickSettings from './QuickSettings';
import HeatMapControl from './HeatMapControl';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import { Spinner } from 'react-kod';
import HeatMap from './HeatMap';
import EmptyList from 'modules/Shared/Components/EmptyList';
const Details = dynamic(() => import('./DetailsModal'));

const MarketMap = ({ data }: { data: TBaseInfo }) => {
  const router = useRouter();
  const isFirstLoad = useRef(true);
  const qsFilters = useQSFilters2(data.filtersInfo ?? []);
  const [filters, setFilters] = useState<TFilter[]>([]);
  const [_, loading, dataItems] = useApi<TDataItem[]>({
    autoGetUrl: apiMaskAddresses.optionMarketMapData,
  });
  const [filtersInfo, setFiltersInfo] = useState(data.filtersInfo ?? []);
  const hoveredDataSetter = useRef<Dispatch<SetStateAction<THoveredData>>>();
  const {
    heatMapState,
    toggleHeatMapLegend,
    selectSetting,
    selectShowCase,
    selectHeatMapSize, 
    toggleIncludeLastPrice,
    updateSizeOptions,
  } = useHeatMapControl({
    quickSettings: data.heatMap.quickSettings,
    sizeOptions: data.sizeOptions,
    showCaseOptions: data.showCaseOptions,
    defaultShowCaseKey: data.heatMap.defaultShowCaseKey,
    defaultSizeKey: data.heatMap.defaultSizeKey,
    filters,
    setFilters,
  });
  //   const {
  //     bubbleState,
  //     toggleBubbleLegend,
  //     selectBubbleSize,
  //     selectX,
  //     selectY,
  //     swapAxis,
  //   } = useBubbleControl({
  //     sizeOptions: data.sizeOptions,
  //     showCaseOptions: data.showCaseOptions,
  //     defaultSizeKey: data.bubble.defaultSizeKey,
  //     defaultXKey: data.bubble.defaultX,
  //     defaultYKey: data.bubble.defaultY,
  //     legends: data.bubble.legends,
  //   });
  const {
    chartRef,
    mode,
    setMode,
    selectDataItem,
    selectedDataItem,
    isFilterModalOpen,
    toggleFilterModal,
    handleOpenFilterModalByCheckAuth,
  } = useControl({
    originalData: dataItems ?? [],
    heatMap: {
      showCase: heatMapState.showCase,
      size: heatMapState.size,
    },
    // bubble: {
    //   size: bubbleState.size,
    //   x: bubbleState.x,
    //   y: bubbleState.y,
    // },
  });
  useLayoutEffect(() => {
    setFilters(qsFilters());
  }, []);
  useLayoutEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    if (router.query.mode !== mode) {
      router.replace(
        {
          pathname: router.pathname,
          query: {
            ...router.query,
            mode,
          },
        },
        undefined,
        { shallow: true }
      );
    }
  }, [mode]);

  const checkAuthOverlay = () => {
    if (filters.length > 0) return false;
    const isHeatmap = mode === 'heatmap';
    const isValidHeatmapState =
      heatMapState.size?.key === 'tradeCapital' &&
      heatMapState.showCase?.key === 'lastPriceChangePercent';

    const isValidBubbleState = true;
    //   bubbleState.size.key === 'tradeCapital' &&
    //   bubbleState.x.key === 'lastPriceChangePercent';

    return isHeatmap ? isValidHeatmapState : isValidBubbleState;
  };
  const hideOverlay = checkAuthOverlay();

  return (
    <LiveContextProvider>
      <MainContext.Provider
        value={{
          mode,
          setMode,
          chartRef,
          filtersInfo,
          setFiltersInfo,
          filters,
          setFilters,
          isFilterModalOpen,
          toggleFilterModal,
          handleOpenFilterModalByCheckAuth,
          hoveredDataSetter,
          showCaseOptions: data.showCaseOptions,
          items: dataItems ?? [],
          heatMap: {
            size: heatMapState.size,
            sizeOptions: heatMapState.sizeOptions,
            showCase: heatMapState.showCase,
            includeLastPrice: heatMapState.includeLastPrice,
            updateSizeOptions,
          },
          toggleHeatMapLegend,

          // bubble: {
          //   sizeKey: bubbleState.size.key,
          //   xKey: bubbleState.x.key,
          //   yKey: bubbleState.y.key,
          //   legends: bubbleState.legends,
          // },
          //toggleBubbleLegend,
        }}
      >
        <PageWrapper
          id="market-map"
          className={mergeClass('page', styles.wrapper, [
            mode === 'bubble',
            styles.wrapper_bubble_adaptive,
          ])}
        >
          {/*just show in mobil*/}
          <Actions
            heatMap={{
              activeSetting: heatMapState.setting,
              onSelectSetting: selectSetting,
              quickSettings: data.heatMap.quickSettings,
              includeLastPrice: heatMapState.includeLastPrice,
              sizeKey: heatMapState.size?.key,
              onSelectSize: selectHeatMapSize,
              showCaseKey: heatMapState.showCase?.key,
              onSelectShowCase: selectShowCase,
              toggleInclueLastPrice: toggleIncludeLastPrice,
              showCaseOptions: data.showCaseOptions,
              sizeOptions: data.sizeOptions,
            }}
            // bubble={{
            //   selectBubbleSize,
            //   bubbleState,
            //   showCaseOptions: data.showCaseOptions,
            //   selectX,
            //   selectY,
            //   swapAxis,
            // }}
            pageTitle={data.title}
          />

          {/*just show to desktop*/}
          <section
            id="controls"
            className={mergeClass(styles.controls, 'only-desktop')}
          >
            <ModeSwitcher />
            {mode === 'heatmap' ? (
              <>
                <QuickSettings
                  onSelectSetting={selectSetting}
                  activeSetting={heatMapState.setting}
                  data={data.heatMap.quickSettings}
                />
                <HeatMapControl
                  className="only-desktop"
                  includeLastPrice={heatMapState.includeLastPrice}
                  sizeKey={heatMapState.size?.key}
                  onSelectSize={selectHeatMapSize}
                  showCaseKey={heatMapState.showCase?.key}
                  onSelectShowCase={selectShowCase}
                  toggleInclueLastPrice={toggleIncludeLastPrice}
                  showCaseOptions={data.showCaseOptions}
                  sizeOptions={heatMapState.sizeOptions}
                />
              </>
            ) : (
              <>
                {/* <FiltersToggle mode={ModesEnum.bubble} forMobile={false} />
                <BubbleAxisControl
                  sizeKey={bubbleState.size.key}
                  sizeOptions={data.sizeOptions}
                  onSelectSize={selectBubbleSize}
                  onSelectX={selectX}
                  onSelectY={selectY}
                  swapAxis={swapAxis}
                  x={bubbleState.x.key}
                  y={bubbleState.y.key}
                  showCaseOptions={data.showCaseOptions}
                /> */}
              </>
            )}
          </section>
          <div className={styles.wrapperChartAndOverlay}>
            <AuthOverlay hideOverlay={hideOverlay} />
            {loading ? (
              <div className={styles.holder}>
                <Spinner />
              </div>
            ) : dataItems?.length ? (
              <>
                {mode === 'heatmap' ? (
                  <HeatMap
                    selectDataItem={selectDataItem}
                    isShowCaseInPercent={heatMapState.showCase?.isPercent}
                    includeLastPrice={heatMapState.includeLastPrice}
                    originalData={dataItems ?? []}
                    showCaseDecimalLength={heatMapState.showCase?.decimalLength}
                    pageTitle={data.title}
                  />
                ) : (
                  <span></span>
                  // <BubbleChart
                  //   selectDataItem={selectDataItem}
                  //   title={data.title}
                  //   swapAxis={swapAxis}
                  //   originalData={dataItems ?? []}
                  // />
                )}
              </>
            ) : (
              <EmptyList className={styles.holder} />
            )}
          </div>
          {selectedDataItem ? (
            <Details data={selectedDataItem} selectDataItem={selectDataItem} />
          ) : null}
        </PageWrapper>
      </MainContext.Provider>
    </LiveContextProvider>
  );
};
export default MarketMap;
