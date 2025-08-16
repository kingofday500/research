import { TColumn, TPreDefinedValue } from 'modules/Shared/Models/Screener';
import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  createContext,
} from 'react';
import {
  BubbleControl,
  DataItem,
  HeatMapControl,
  Legend,
  ModesEnum,
  ShowCaseOption,
  TBubbleLegend,
  THoveredData,
  TShowCaseLegends,
} from '../model';
const MainContext = createContext<{
  mode: ModesEnum;
  chartRef: any;
  setMode: (mode: ModesEnum) => void;
  filters: TPreDefinedValue[];
  setFilters: Dispatch<SetStateAction<TPreDefinedValue[]>>;
  showCaseOptions: ShowCaseOption[];
  heatMap: HeatMapControl;
  bubble: BubbleControl;
  columns: TColumn[];
  setColumns: Dispatch<SetStateAction<TColumn[]>>;
  toggleHeatMapLegend: (l: Legend) => void;
  toggleBubbleLegend: (l: TBubbleLegend) => void;
  isFilterModalOpen: boolean;
  toggleFilterModal: Dispatch<SetStateAction<boolean>>;
  handleOpenFilterModalByCheckAuth: () => void;
  hoveredDataSetter?: MutableRefObject<
    Dispatch<SetStateAction<THoveredData>> | undefined
  >;
  items: DataItem[];
}>({
  mode: ModesEnum.heatmap,
  chartRef: null,
  setMode: () => {},
  columns: [],
  setColumns: () => {},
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
  bubble: {
    legends: [],
    sizeKey: null,
    xKey: '',
    yKey: '',
  },
  showCaseOptions: [],
  toggleHeatMapLegend: () => {},
  toggleBubbleLegend: () => {},
  setFilters: () => {},
  //updateData: () => { }
});
export default MainContext;
