// import { useCallback } from 'react';
// import { TDataItem, TShowCaseOption } from '../Models';
// import { toCamelCase } from 'helpers/utils/string';

// const useHeatmapLegends = ({
//   showCaseOptions,
// }: {
//   showCaseOptions: TShowCaseOption[];
// }) => {
//   return useCallback(
//     (data: TDataItem[]) => {
//       return showCaseOptions.map((opt) => {
//         if (opt.mode === 'bubble' || opt.key !== 'lastPriceChangePercent')
//           return opt;
//         const key = toCamelCase(opt.key);
//         const values = data
//           .filter(
//             (x) =>
//               typeof x[key] !== 'undefined' &&
//               x[key] !== null &&
//               x.typeCategory === 'Instrument'
//           )
//           .map((x) => x[key]);
//         const min = Math.min(...values);
//         const max = Math.max(...values);
//         let ranges: number[] = [];
//         if (min >= -1 && max <= 1) {
//           ranges = [0.6, 0.2];
//         } else if (min >= -2 && max <= 2) {
//           ranges = [1, 0.3];
//         } else if (min >= -3 && max <= 3) {
//           ranges = [1.5, 0.5];
//         } else if (min >= -4 && max <= 4) {
//           ranges = [2.5, 0.6];
//         } else if (min >= -5 && max <= 5) {
//           ranges = [3, 0.8];
//         } else if (min >= -6 && max <= 6) {
//           ranges = [3.5, 1];
//         } else if (min >= -7 && max <= 7) {
//           ranges = [4, 1];
//         } else {
//           ranges = [5, 1.5];
//         }
//         return {
//           ...opt,
//           legends: [
//             {
//               title: `بیشتر از ${opt.isPercent ? '%' : ''}${ranges[0]}`,
//               color: '#30CC5A',
//               from: ranges[0],
//             },
//             {
//               title: `از ${opt.isPercent ? '%' : ''}${ranges[0]} تا ${opt.isPercent ? '%' : ''}${ranges[1]}`,
//               color: '#35764E',
//               from: ranges[1],
//               to: ranges[0],
//             },
//             {
//               title: `از ${opt.isPercent ? '%' : ''}${ranges[1]} تا ${opt.isPercent ? '%' : ''}${ranges[1]}-`,
//               color: '#787B86',
//               from: -ranges[1],
//               to: ranges[1],
//             },
//             {
//               title: `از ${opt.isPercent ? '%' : ''}${ranges[1]}- تا ${opt.isPercent ? '%' : ''}${ranges[0]}-`,
//               color: '#8B444E',
//               from: -ranges[0],
//               to: -ranges[1],
//             },
//             {
//               title: `کمتر از ${opt.isPercent ? '%' : ''}${ranges[0]}-`,
//               color: '#F63538',
//               to: -ranges[0],
//             },
//           ],
//         };
//       });
//     },
//     [showCaseOptions]
//   );
// };
// export default useHeatmapLegends;
