import SharedContext from 'modules/Shared/Context';
import useManageQueryParams from 'modules/Shared/Hooks/useManageQueryParams';
import { useContext, useEffect, useRef, useState } from 'react';
import { TDataItem, ModesEnum, TShowCaseOption, TSizeOption } from '../Models';
import useSymbolLiveData from './useSymbolLiveData';

const useControl = (props: {
  originalData: TDataItem[];
  heatMap: {
    size: TSizeOption | null;
    showCase: TShowCaseOption | null;
  };
  // bubble: {
  //   size: SizeOption;
  //   x: ShowCaseOption;
  //   y: ShowCaseOption;
  // };
}) => {
  const chartRef = useRef<any>();
  const { auth, setAuthModalInfo } = useContext(SharedContext);
  const [isFilterModalOpen, toggleFilterModal] = useState(false);
  const { addQueryParams, deleteQueryParams, query } = useManageQueryParams();
  const [mode, setMode] = useState<ModesEnum>(
    query.mode === 'bubble' ? ModesEnum.bubble : ModesEnum.heatmap
  );
  const [selectedDataItem, setSelectDataItem] = useState<TDataItem | null>(null);
  const handleOpenFilterModalByCheckAuth = () => {
    if (auth) {
      toggleFilterModal(true);
    } else {
      setAuthModalInfo({ isOpen: true });
    }
  };
  useSymbolLiveData({
    mode,
    originalData: props.originalData,
    chartRef: chartRef,
    heatMap: {
      size: props.heatMap.size,
      showCase: props.heatMap.showCase,
    },
    // bubble: {
    //   size: props.bubble.size,
    //   x: props.bubble.x,
    //   y: props.bubble.y,
    // },
  });
  const handleModeChange = (mode: ModesEnum) => {
    setMode(mode);
  };
  const selectDataItem = (data: TDataItem | null) => {
    //if(data?.typeCategory === "Bonds") return; // disabled modal details for Bonds
    setSelectDataItem(data);
    addQueryParams({ instrumentIsin: data?.instrumentIsin });
    if (data === null) {
      deleteQueryParams(['instrumentIsin']);
    }
  };
  useEffect(() => {
    if (query.instrumentIsin) {
      const findDataSelect = props.originalData.find(
        (item) => item.instrumentIsin === query.instrumentIsin
      );

      setSelectDataItem(findDataSelect as TDataItem);
    }
  }, [query.instrumentIsin, props.originalData]);
  return {
    mode,
    chartRef,
    setMode: handleModeChange,
    selectedDataItem,
    selectDataItem,
    isFilterModalOpen,
    toggleFilterModal,
    handleOpenFilterModalByCheckAuth,
  };
};
export default useControl;
