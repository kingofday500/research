//port { useCallback, useReducer } from 'react';
import {
  // TBubbleControlAction,
  // TBubbleControlActionType,
  TBubbleLegend,
  TShowCaseOption,
  TSizeOption,
} from '../Models';
import { useRouter } from 'next/router';

type BubbleControlProps = {
  sizeOptions: TSizeOption[];
  showCaseOptions: TShowCaseOption[];
  defaultSizeKey: string;
  defaultXKey: string;
  defaultYKey: string;
  legends: TBubbleLegend[];
};
export type TBubbleControlState = {
  size: TSizeOption;
  x: TShowCaseOption;
  y: TShowCaseOption;
  legends: TBubbleLegend[];
};
// const reducer = (
//   state: TBubbleControlState,
//   action: TBubbleControlAction
// ): TBubbleControlState => {
  // switch (action.type) {
  //   case BubbleControlActionType.selectSize:
  //     return { ...state, size: action.payload };
  //   case BubbleControlActionType.selectX:
  //     return { ...state, x: action.payload };
  //   case BubbleControlActionType.selectY:
  //     return { ...state, y: action.payload };
  //   case BubbleControlActionType.swapAxis:
  //     return { ...state, y: state.x, x: state.y };
  //   case BubbleControlActionType.toggleLegend:
  //     return {
  //       ...state,
  //       legends:
  //         state.legends.map((x) => ({
  //           ...x,
  //           disabled:
  //             x.key === action.payload.key &&
  //             (x.disabled
  //               ? true
  //               : state.legends.filter((x) => !x.disabled).length !== 1)
  //               ? !x.disabled
  //               : x.disabled,
  //         })) ?? [],
  //     };
  //   default:
  //     return state;
  // }
//};
const useBubbleControl = (props: BubbleControlProps) => {
  // const router = useRouter();
  // const [bubbleState, dispatch] = useReducer(reducer, {
  //   size: props.sizeOptions.find((x) => x.key === props.defaultSizeKey)!,
  //   x: props.showCaseOptions.find(
  //     (x) => x.key === (router.query.x ? router.query.x : props.defaultXKey)
  //   )!,
  //   y: props.showCaseOptions.find(
  //     (x) => x.key === (router.query.y ? router.query.y : props.defaultYKey)
  //   )!,
  //   legends: props.legends,
  // });
  // const toggleBubbleLegend = useCallback((l: TBubbleLegend) => {
  //   dispatch({ type: BubbleControlActionType.toggleLegend, payload: l });
  // }, []);
  // const selectBubbleSize = useCallback((key: string) => {
  //   const newSize = props.sizeOptions.find((x) => x.key === key)!;
  //   dispatch({ type: BubbleControlActionType.selectSize, payload: newSize });
  // }, []);
  // const selectX = useCallback(
  //   (key: string) => {
  //     router.replace(
  //       {
  //         pathname: router.pathname,
  //         query: {
  //           ...router.query,
  //           x: key,
  //         },
  //       },
  //       undefined,
  //       { shallow: true }
  //     );
  //     const newOpt = props.showCaseOptions.find((x) => x.key === key)!;
  //     dispatch({ type: BubbleControlActionType.selectX, payload: newOpt });
  //   },
  //   [router.query]
  // );
  // const selectY = useCallback(
  //   (key: string) => {
  //     router.replace(
  //       {
  //         pathname: router.pathname,
  //         query: {
  //           ...router.query,
  //           y: key,
  //         },
  //       },
  //       undefined,
  //       { shallow: true }
  //     );
  //     const newOpt = props.showCaseOptions.find((x) => x.key === key)!;
  //     dispatch({ type: BubbleControlActionType.selectY, payload: newOpt });
  //   },
  //   [router.query]
  // );
  // const swapAxis = useCallback(() => {
  //   router.replace(
  //     {
  //       pathname: router.pathname,
  //       query: {
  //         ...router.query,
  //         x: (bubbleState.y.key as string).toLowerCase(),
  //         y: (bubbleState.x.key as string).toLowerCase(),
  //       },
  //     },
  //     undefined,
  //     { shallow: true }
  //   );
  //   dispatch({ type: BubbleControlActionType.swapAxis });
  // }, [bubbleState]);
  // return {
  //   bubbleState,
  //   toggleBubbleLegend,
  //   selectBubbleSize,
  //   selectX,
  //   selectY,
  //   swapAxis,
  // };
};
export default useBubbleControl;
