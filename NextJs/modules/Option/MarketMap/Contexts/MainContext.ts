import {
  TColumnInfo,
  TFilter,
  TFilterInfo,
} from 'modules/Shared/Models/Screener2';
import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  createContext,
} from 'react';
import {
  //BubbleControl,
  TDataItem,
  THeatMapControl,
  TLegend,
  ModesEnum,
  TShowCaseOption,
  TBubbleLegend,
  THoveredData,
  //THoveredData,
} from '../Models';
const MainContext = createContext<{
  mode: ModesEnum;
  chartRef: any;
  setMode: (mode: ModesEnum) => void;
  filters: TFilter[];
  setFilters: Dispatch<SetStateAction<TFilter[]>>;
  showCaseOptions: TShowCaseOption[];
  heatMap: THeatMapControl;
  //bubble: TBubbleControl;
  filtersInfo: TFilterInfo[];
  setFiltersInfo: Dispatch<SetStateAction<TFilterInfo[]>>;
  toggleHeatMapLegend: (l: TLegend) => void;
  //toggleBubbleLegend: (l: TBubbleLegend) => void;
  isFilterModalOpen: boolean;
  toggleFilterModal: Dispatch<SetStateAction<boolean>>;
  handleOpenFilterModalByCheckAuth: () => void;
  hoveredDataSetter?: MutableRefObject<
    Dispatch<SetStateAction<THoveredData>> | undefined
  >;
  items: TDataItem[];
}>({
  mode: ModesEnum.heatmap,
  chartRef: null,
  setMode: () => {},
  filtersInfo: [],
  setFiltersInfo: () => {},
  filters: [],
  items: [],
  isFilterModalOpen: false,
  toggleFilterModal: () => {},
  handleOpenFilterModalByCheckAuth: () => {},
  heatMap: {
    size: null,
    sizeOptions: [],
    updateSizeOptions: () => {},
    showCase: null,
    includeLastPrice: false,
  },
  // bubble: {
  //   legends: [],
  //   sizeKey: null,
  //   xKey: '',
  //   yKey: '',
  // },
  showCaseOptions: [],
  toggleHeatMapLegend: () => {},
  //toggleBubbleLegend: () => {},
  setFilters: () => {},
  //updateData: () => { }
});
export default MainContext;
