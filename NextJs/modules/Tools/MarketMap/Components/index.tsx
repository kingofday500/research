import { apiMaskAddresses } from 'config/api/addresses';
import { mergeClass } from 'helpers/utils/string';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import EmptyList from 'modules/Shared/Components/EmptyList';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useApi from 'modules/Shared/Hooks/useApi';
import useQSFilters from 'modules/Shared/Hooks/useQSFilters';
import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/tools/market-map/index.module.scss';
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { Spinner } from 'react-kod';
import useBubbleControl from '../Hooks/useBubbleControl';
import useControl from '../Hooks/useControl';
import useHeatMapControl from '../Hooks/useHeatMapControl';
import { MainContext } from '../context';
import MarketMapResponse, {
  DataItem,
  Last_Price_Change_Percent_Show_Case,
  ModesEnum,
  TDataResponse,
  TFormattedDataResponse,
  THoveredData,
  TShowCaseLegends,
} from '../model';
import Actions from './Actions.mobile';
import BubbleAxisControl from './BubbleAxisControl';
import BubbleChart from './BubbleChart';
import FiltersToggle from './FiltersToggle';
import HeatMap from './HeatMap';
import HeatMapControl from './HeatMapControl';
import ModeSwitcher from './ModeSwitcher';
import QuickSettings from './QuickSettings';
import MarketMapLegends from 'config/api/realData/marketMapLegends.json';
const Details = dynamic(() => import('./Details'));

const MarketMap = ({ data }: { data: MarketMapResponse }) => {
  const router = useRouter();
  const isFirstLoad = useRef(true);
  const qsFilters = useQSFilters(data.columns ?? []);
  const [filters, setFilters] = useState<TPreDefinedValue[]>([]);
  const [_, loading, dataResult] = useApi<
    TDataResponse,
    TFormattedDataResponse
  >({
    autoGetUrl: apiMaskAddresses.marketMapData,
    mapper: (res) => {
      return {
        ...res!,
        legends: [
          ...MarketMapLegends,
          {
            key: Last_Price_Change_Percent_Show_Case,
            legends: res?.legends ?? [],
          },
        ],
      };
    },
  });
  const [columns, setColumns] = useState(data.columns ?? []);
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
    showCaseLegends: dataResult?.legends as TShowCaseLegends[],
    setFilters,
  });
  const {
    bubbleState,
    toggleBubbleLegend,
    selectBubbleSize,
    selectX,
    selectY,
    swapAxis,
  } = useBubbleControl({
    sizeOptions: data.sizeOptions,
    showCaseOptions: data.showCaseOptions,
    defaultSizeKey: data.bubble.defaultSizeKey,
    defaultXKey: data.bubble.defaultX,
    defaultYKey: data.bubble.defaultY,
    legends: data.bubble.legends,
  });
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
    originalData: dataResult?.data ?? [],
    heatMap: {
      showCase: heatMapState.showCase,
      size: heatMapState.size,
      showCaseLegends: heatMapState.showCaseLegends,
    },
    bubble: {
      size: bubbleState.size,
      x: bubbleState.x,
      y: bubbleState.y,
    },
  });
  useEffect(() => {
    setFilters(qsFilters());
  }, []);
  useEffect(() => {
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

    const isValidBubbleState =
      bubbleState.size.key === 'tradeCapital' &&
      bubbleState.x.key === 'lastPriceChangePercent';

    return isHeatmap ? isValidHeatmapState : isValidBubbleState;
  };
  const hideOverlay = checkAuthOverlay();

  return (
    <ContextProvider>
      <MainContext.Provider
        value={{
          mode,
          setMode,
          chartRef,
          columns: columns,
          setColumns,
          filters,
          setFilters,
          isFilterModalOpen,
          toggleFilterModal,
          handleOpenFilterModalByCheckAuth,
          hoveredDataSetter,
          showCaseOptions: data.showCaseOptions,
          items: dataResult?.data ?? [],
          heatMap: {
            size: heatMapState.size,
            sizeOptions: heatMapState.sizeOptions,
            showCase: heatMapState.showCase,
            includeLastPrice: heatMapState.includeLastPrice,
            showCaseLegends: dataResult?.legends as TShowCaseLegends[],
            updateSizeOptions,
          },
          bubble: {
            sizeKey: bubbleState.size.key,
            xKey: bubbleState.x.key,
            yKey: bubbleState.y.key,
            legends: bubbleState.legends,
          },
          toggleHeatMapLegend,
          toggleBubbleLegend,
          //updateData
        }}
      >
        <PageWrapper
          id="market-map"
          className={mergeClass('page', styles.wrapper, [
            mode === 'bubble',
            styles.wrapper_bubble_adaptive,
          ])}
        >
          {/*just show to mobile*/}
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
            bubble={{
              selectBubbleSize,
              bubbleState,
              showCaseOptions: data.showCaseOptions,
              selectX,
              selectY,
              swapAxis,
            }}
            pageTitle={data.title}
          />
          {/*just show to mobile*/}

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
                <FiltersToggle mode={ModesEnum.bubble} forMobile={false} />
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
                />
              </>
            )}
          </section>
          {/*just show to desktop*/}

          <div className={styles.wrapperChartAndOverlay}>
            {!loading && <AuthOverlay hideOverlay={hideOverlay} />}
            {loading ? (
              <div className={styles.holder}>
                <Spinner />
              </div>
            ) : dataResult?.data?.length ? (
              <>
                {mode === 'heatmap' ? (
                  <HeatMap
                    selectDataItem={selectDataItem}
                    isShowCaseInPercent={heatMapState.showCase?.isPercent}
                    includeLastPrice={heatMapState.includeLastPrice}
                    originalData={dataResult.data ?? []}
                    showCaseDecimalLength={heatMapState.showCase?.decimalLength}
                    pageTitle={data.title}
                  />
                ) : (
                  <BubbleChart
                    selectDataItem={selectDataItem}
                    title={data.title}
                    swapAxis={swapAxis}
                    originalData={dataResult.data ?? []}
                  />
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
    </ContextProvider>
  );
};
export default MarketMap;
