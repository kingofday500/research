import { Option } from 'modules/Shared/Models';
import { TFilter } from 'modules/Shared/Models/Screener2';
import { useRouter } from 'next/router';
import { Dispatch, SetStateAction, useCallback, useReducer } from 'react';
import {
  THeatMapControlAction,
  HeatMapControlActionTypeEnum,
  //Instrument_Fund_Type,
  //Legend,
  //Market_Capital_Size,
  TQuickSetting,
  TShowCaseOption,
  TSizeOption,
  TLegend,
  //Type_Category_Id,
} from '../Models';

type HeatMapControlProps = {
  quickSettings: TQuickSetting[];
  sizeOptions: TSizeOption[];
  showCaseOptions: TShowCaseOption[];
  defaultSizeKey: string;
  defaultShowCaseKey: string;
  filters: TFilter[];
  setFilters: Dispatch<SetStateAction<TFilter[]>>;
};
type HeatMapControlState = {
  size: Option | null;
  sizeOptions: TSizeOption[];
  showCase: TShowCaseOption | null;
  setting: TQuickSetting | null;
  includeLastPrice: boolean;
};
const reducer = (
  state: HeatMapControlState,
  action: THeatMapControlAction
): HeatMapControlState => {
  switch (action.type) {
    case HeatMapControlActionTypeEnum.selectSetting:
      return {
        ...state,
        size: action.payload.size,
        showCase: action.payload.showCase,
        setting: action.payload.setting,
      };
    case HeatMapControlActionTypeEnum.selectSize:
      return { ...state, size: action.payload, setting: null };
    case HeatMapControlActionTypeEnum.updateSizeOptions:
      return { ...state, sizeOptions: action.payload };
    case HeatMapControlActionTypeEnum.selectShowCase:
      return { ...state, showCase: action.payload, setting: null };
    case HeatMapControlActionTypeEnum.toggleIncludeLastPrice:
      return { ...state, includeLastPrice: action.payload };
    case HeatMapControlActionTypeEnum.toggleLegend:
      if (!state.showCase) return state;
      if (typeof action.payload.exactValue !== 'undefined') {
        const currentLegend = state.showCase?.legends?.find(
          (l) => l.exactValue === action.payload.exactValue
        );
        if (
          !currentLegend?.disabled &&
          state.showCase?.legends?.filter((x) => !x.disabled).length === 1
        )
          return state;
        return {
          ...state,
          showCase: {
            ...state.showCase,
            legends: state.showCase?.legends?.map((x) =>
              x.exactValue === action.payload.exactValue
                ? {
                    ...x,
                    disabled: !x.disabled,
                  }
                : x
            ),
          },
        };
      } else {
        const currentLegend = state.showCase?.legends?.find(
          (l) => l.from === action.payload.from && l.to === action.payload.to
        );
        if (
          !currentLegend?.disabled &&
          state.showCase?.legends?.filter((x) => !x.disabled).length === 1
        )
          return state;
        return {
          ...state,
          showCase: {
            ...state.showCase,
            legends: state.showCase?.legends?.map((x) =>
              x.from === action.payload.from && x.to === action.payload.to
                ? {
                    ...x,
                    disabled: !x.disabled,
                  }
                : x
            ),
          },
        };
      }
  
    default:
      return state;
  }
};
const useHeatMapControl = (props: HeatMapControlProps) => {
  const router = useRouter();

  const [heatMapState, dispatch] = useReducer(reducer, null, () => {
    let size: Option | null =
      props.sizeOptions.find((x) => x.key === props.defaultSizeKey) ?? null;
    let showCase: TShowCaseOption | null =
      props.showCaseOptions.find((x) => x.key === props.defaultShowCaseKey) ??
      null;
    if (router.query.hasOwnProperty('size')) {
      size =
        props.sizeOptions.find((x) =>
          !router.query.size
            ? x.key === null
            : x.key && x.key === router.query.size
        ) ?? null;
    }
    if (router.query.hasOwnProperty('showCase')) {
      showCase =
        props.showCaseOptions.find((x) =>
          !router.query.showCase
            ? x.key === null
            : x.key === router.query.showCase
        ) ?? null;
    }
    let sizeOptions = props.sizeOptions;
    try {
      // let ids = Array.isArray(router.query.id)
      //   ? (router.query.id as string[])
      //   : [router.query.id as string];
      // let values = Array.isArray(router.query.value)
      //   ? (router.query.value as string[])
      //   : [router.query.value as string];
      // const typeFilterIndex = ids.findIndex(
      //   (x) => x === Type_Category_Id.toString()
      // );
      // if (values[typeFilterIndex]) {
      //   const parsedValues = JSON.parse(JSON.parse(values[typeFilterIndex]));
      //   if (parsedValues.some((x: string) => x !== Instrument_Fund_Type)) {
      //     sizeOptions = sizeOptions.map((x) =>
      //       x.key === Market_Capital_Size
      //         ? {
      //             ...x,
      //             disabled: true,
      //           }
      //         : x
      //     );
      //   }
      // }
    } catch (e) {
      console.log('Failed check QS for size option init', e);
    }

    return {
      setting:
        router.query.size || router.query.showCase
          ? null
          : props.quickSettings[0],
      size,
      showCase,
      sizeOptions,
      includeLastPrice: router.query.includeLastPrice === 'true',
    };
  });

  const toggleHeatMapLegend = useCallback((l: TLegend) => {
    dispatch({ type: HeatMapControlActionTypeEnum.toggleLegend, payload: l });
  }, []);

  const selectSetting = useCallback(
    (s: TQuickSetting | null) => {
      let newSize = s
        ? props.sizeOptions.find((x) => x.key === s.sizeKey)
        : null;
      let newShowCaseKey = s
        ? props.showCaseOptions.find((x) => x.key === s.showCaseKey)
        : null;

      const newSizeKey = newSize && newSize.key ? newSize.key : null;
      const newShowCase =
        newShowCaseKey && newShowCaseKey.key ? newShowCaseKey.key : '';
      router.replace(
        {
          pathname: router.pathname,
          query: {
            ...router.query,
            ...(s
              ? {
                  size: newSizeKey,
                  showCase: newShowCase,
                }
              : {}),
          },
        },
        undefined,
        { shallow: true }
      );
      dispatch({
        type: HeatMapControlActionTypeEnum.selectSetting,
        payload: {
          setting: s,
          size: newSize ?? null,
          showCase: newShowCaseKey ?? null,
        },
      });
    },
    [router.query]
  );
  const selectHeatMapSize = useCallback(
    (key: string) => {
      router.replace(
        {
          pathname: router.pathname,
          query: {
            ...router.query,
            size: key,
          },
        },
        undefined,
        { shallow: true }
      );
      dispatch({
        type: HeatMapControlActionTypeEnum.selectSize,
        payload: props.sizeOptions.find((x) => x.key === key) ?? null,
      });
      // props.setFilters((filters) =>
      //   filters
      // .filter((f) => {
      //   if (f.id !== Type_Category_Id || f.value === null)
      //     return true;
      //   const values = JSON.parse(f.value);
      //   if (values.some((v: string) => v === Instrument_Fund_Type))
      //     return true;
      //   else return false;
      // })
      // .map((f) => {
      //   if (f.columnId !== Type_Category_Id || f.value === null) return f;
      //   const values = JSON.parse(f.value);
      //   return {
      //     ...f,
      //     value: JSON.stringify(
      //       values.filter((x: string) => x === Instrument_Fund_Type)
      //     ),
      //   };
      // })
      //);
    },
    [router.query]
  );
  const selectShowCase = useCallback(
    (key: string) => {
      router.replace(
        {
          pathname: router.pathname,
          query: {
            ...router.query,
            showCase: key,
          },
        },
        undefined,
        { shallow: true }
      );
      dispatch({
        type: HeatMapControlActionTypeEnum.selectShowCase,
        payload: props.showCaseOptions.find((x) => x.key === key) ?? null,
      });
    },
    [router.query]
  );
  const toggleIncludeLastPrice = useCallback(
    (include: boolean) => {
      router.replace(
        {
          pathname: router.pathname,
          query: {
            ...router.query,
            includeLastPrice: include ? 'true' : 'false',
          },
        },
        undefined,
        { shallow: true }
      );
      dispatch({
        type: HeatMapControlActionTypeEnum.toggleIncludeLastPrice,
        payload: include,
      });
    },
    [router.query]
  );
  const updateSizeOptions = (updatedOptions: TSizeOption[]) => {
    dispatch({
      type: HeatMapControlActionTypeEnum.updateSizeOptions,
      payload: updatedOptions,
    });
  };
  return {
    heatMapState,
    toggleHeatMapLegend,
    selectSetting,
    selectHeatMapSize,
    selectShowCase,
    toggleIncludeLastPrice,
    updateSizeOptions,
  };
};
export default useHeatMapControl;
