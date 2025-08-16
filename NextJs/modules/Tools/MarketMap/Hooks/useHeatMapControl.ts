import { Option } from 'modules/Shared/Models';
import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import { useRouter } from 'next/router';
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useLayoutEffect,
  useReducer,
} from 'react';
import {
  HeatMapControlAction,
  HeatMapControlActionType,
  Instrument_Fund_Type,
  Legend,
  Market_Capital_Size,
  QuickSetting,
  ShowCaseOption,
  SizeOption,
  TShowCaseLegends,
  Type_Category_Id,
} from '../model';

type HeatMapControlProps = {
  quickSettings: QuickSetting[];
  sizeOptions: SizeOption[];
  showCaseOptions: ShowCaseOption[];
  showCaseLegends?: TShowCaseLegends[];
  defaultSizeKey: string;
  defaultShowCaseKey: string;
  filters: TPreDefinedValue[];
  setFilters: Dispatch<SetStateAction<TPreDefinedValue[]>>;
};
type HeatMapControlState = {
  size: Option | null;
  sizeOptions: SizeOption[];
  showCase: ShowCaseOption | null;
  setting: QuickSetting | null;
  includeLastPrice: boolean;
  showCaseLegends?: TShowCaseLegends[];
};
const reducer = (
  state: HeatMapControlState,
  action: HeatMapControlAction
): HeatMapControlState => {
  switch (action.type) {
    case HeatMapControlActionType.selectSetting:
      return {
        ...state,
        size: action.payload.size,
        showCase: action.payload.showCase,
        setting: action.payload.setting,
      };
    case HeatMapControlActionType.initShowCaseLegends:
      return { ...state, showCaseLegends: action.payload };
    case HeatMapControlActionType.selectSize:
      return { ...state, size: action.payload, setting: null };
    case HeatMapControlActionType.updateSizeOptions:
      return { ...state, sizeOptions: action.payload };
    case HeatMapControlActionType.selectShowCase:
      return { ...state, showCase: action.payload, setting: null };
    case HeatMapControlActionType.toggleIncludeLastPrice:
      return { ...state, includeLastPrice: action.payload };
    case HeatMapControlActionType.toggleLegend:
      return {
        ...state,
        showCaseLegends: state.showCaseLegends?.map((x) => {
          if (x.key !== state.showCase?.key) return x;
          else
            return {
              ...x,
              legends: x.legends?.map((l) => ({
                ...l,
                disabled:
                  l.from === action.payload.from &&
                  l.to === action.payload.to &&
                  (l.disabled
                    ? true
                    : x.legends?.filter((y) => !y.disabled).length !== 1)
                    ? !l.disabled
                    : l.disabled,
              })),
            };
        }),
      };
    default:
      return state;
  }
};
const useHeatMapControl = (props: HeatMapControlProps) => {
  const router = useRouter();

  const [heatMapState, dispatch] = useReducer(reducer, null, () => {
    let size: Option | null =
      props.sizeOptions.find((x) => x.key === props.defaultSizeKey) ?? null;
    let showCase: ShowCaseOption | null =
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
      let ids = Array.isArray(router.query.id)
        ? (router.query.id as string[])
        : [router.query.id as string]; // qs.getAll("id");
      let values = Array.isArray(router.query.value)
        ? (router.query.value as string[])
        : [router.query.value as string];
      const typeFilterIndex = ids.findIndex(
        (x) => x === Type_Category_Id.toString()
      );
      if (values[typeFilterIndex]) {
        const parsedValues = JSON.parse(JSON.parse(values[typeFilterIndex]));
        if (parsedValues.some((x: string) => x !== Instrument_Fund_Type)) {
          sizeOptions = sizeOptions.map((x) =>
            x.key === Market_Capital_Size
              ? {
                  ...x,
                  disabled: true,
                }
              : x
          );
        }
      }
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

  const toggleHeatMapLegend = useCallback((l: Legend) => {
    dispatch({ type: HeatMapControlActionType.toggleLegend, payload: l });
  }, []);

  const selectSetting = useCallback(
    (s: QuickSetting | null) => {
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
        type: HeatMapControlActionType.selectSetting,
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
        type: HeatMapControlActionType.selectSize,
        payload: props.sizeOptions.find((x) => x.key === key) ?? null,
      });
      // props.setFilters((filters) =>
      //   filters
      // .filter((f) => {
      //   if (f.columnId !== Type_Category_Id || f.value === null)
      //     return true;
      //   const values = JSON.parse(f.value);
      //   if (values.some((v: string) => v === Instrument_Fund_Type))
      //     return true;
      //   else return false;
      // })
      //     .map((f) => {
      //       if (f.columnId !== Type_Category_Id || f.value === null) return f;
      //       const values = JSON.parse(f.value);
      //       return {
      //         ...f,
      //         value: JSON.stringify(
      //           values.filter((x: string) => x === Instrument_Fund_Type)
      //         ),
      //       };
      //     })
      // );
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
        type: HeatMapControlActionType.selectShowCase,
        payload: props.showCaseOptions.find((x) => x.key === key) ?? null,
      });
    },
    [router.query, props.showCaseOptions]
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
        type: HeatMapControlActionType.toggleIncludeLastPrice,
        payload: include,
      });
    },
    [router.query]
  );
  const updateSizeOptions = (updatedOptions: SizeOption[]) => {
    dispatch({
      type: HeatMapControlActionType.updateSizeOptions,
      payload: updatedOptions,
    });
  };
  useLayoutEffect(() => {
    dispatch({
      type: HeatMapControlActionType.initShowCaseLegends,
      payload: props.showCaseLegends ?? [],
    });
  }, [props.showCaseLegends]);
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
