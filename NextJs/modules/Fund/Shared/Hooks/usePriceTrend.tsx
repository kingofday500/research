import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import { useCallback, useMemo, useRef } from 'react';
import { Boundry, FundPriceTrendEntry, PriceTrendResult } from '../Models';

import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import {
  PointOptionsObject,
  SeriesLegendItemClickCallbackFunction,
  XAxisPlotLinesOptions,
} from 'highcharts';
import { useTranslation } from 'react-i18next';
import { PlotLineTypesEnum } from '../Models';
const usePriceTrend = ({ isETF, id }: { isETF?: boolean; id: string }) => {
  const { t } = useTranslation();
  const plotLinesVisibility = useRef({
    [PlotLineTypesEnum.SharingProfit]: true,
    [PlotLineTypesEnum.UnitDecomposition]: true,
  });
  const [call, loading, result] = useApi<
    FundPriceTrendEntry[],
    PriceTrendResult[]
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsPriceTrend}?nationalCode=${id}&isEtf=${isETF}`,
    cachingLifeTimeInSeconds: 600,
    mapper: (data) => {
      if (!isETF) {
        return (
          data
            ?.map((x) => ({
              date: convertFromUnixToDateTime(x[0]),
              sellNavPerShare: x[1],
              purchaseNavPerShare: x[2],
              finalPrice: null,
              statisticalPrice: x[3],
              unitDecomposition: x[4],
              profitSharing: x[5] as number,
            }))
            .sort(sortAsc('date')) ?? []
        );
      } else {
        return (
          data
            ?.map((x) => ({
              date: convertFromUnixToDateTime(x[0]),
              sellNavPerShare: x[1],
              purchaseNavPerShare: x[2],
              finalPrice: x[3],
              statisticalPrice: x[4] as number,
              unitDecomposition: x[5],
              profitSharing: x[6] as number,
            }))
            .sort(sortAsc('date')) ?? []
        );
      }
    },
  });
  const series = useMemo(
    () => ({
      issuedPrcie: {
        name: t('issuedPrcie'),
        color: 'var(--green)',
      },
      cancellationPrice: {
        name: t('cancellationPrice'), //1
        color: 'var(--red)',
      },
      finalPrice: {
        name: t('finalPrice'), //2
        color: 'var(--purple)',
      },
      statisticalPrice: {
        name: t('statisticalPrice'), //3
        color: 'var(--blue)',
      },
      sharingProfit: {
        name: t('sharingProfit'), //4
        color: 'var(--pics)',
      },
      unitDecomposition: {
        name: t('unitDecomposition'), //5
        color: 'var(--pics)',
      },
    }),
    []
  );
  const getProfitSharingData = useCallback(
    (
      data: any[],
      minValue: number | null
    ): (
      | number
      | [number | string, number | null]
      | null
      | PointOptionsObject
    )[] =>
      data.map((d) => ({
        x: d.date,
        y:
          (d.profitSharing !== null && d.profitSharing >= 0) ||
          d.unitDecomposition !== ''
            ? minValue
            : null,
        // marker: {
        //   enabled: d.profitSharing !== null && d.profitSharing >= 0,
        //   fillColor: "transparent",
        //   lineWidth: 2,
        //   symbol: "circle",
        //   radius: 4,
        // },
      })),
    []
  );
  const getUnitDecompositionData = useCallback(
    (
      data: any[],
      minValue: number | null
    ): (
      | number
      | [number | string, number | null]
      | null
      | PointOptionsObject
    )[] =>
      data.map((x) => ({
        x: x.date,
        y: x.unitDecomposition ? minValue : null,
        // marker: {
        //   enabled: x.unitDecomposition !== "",
        //   symbol: "circle",
        //   radius: x.profitSharing !== null && x.profitSharing >= 0 ? 2 : 4,
        // },
      })),
    []
  );
  const handlePlotLineLabel = useCallback((x: PriceTrendResult) => {
    let lbl = '<span style="z-index:99">',
      br = '';
    if (x.unitDecomposition !== null) {
      lbl += `${br}<small>${series.unitDecomposition.name}: 1 &nbsp;<span>${t(
        'to'
      )} ${x.unitDecomposition}</span></small>`;
    }
    return lbl + '</span>';
  }, []);
  const calcBoundry = (from?: number, to?: number): Boundry => {
    if (!result) return { min: null, max: null };
    const res = result as PriceTrendResult[];
    let boundry = res
      .filter((x) => (from ? x.date > from : true) && (to ? x.date < to : true))
      .reduce(
        (prev: Boundry, x) => {
          let values = [];
          if (x.sellNavPerShare !== null) values.push(x.sellNavPerShare);
          if (x.purchaseNavPerShare !== null)
            values.push(x.purchaseNavPerShare);
          if (isETF && x.finalPrice !== null) values.push(x.finalPrice);
          if (x.statisticalPrice !== null) values.push(x.statisticalPrice);
          if (!values.length) return prev;
          let min = Math.min(...values);
          let max = Math.max(...values);
          return {
            min: prev.min === null ? min : prev.min < min ? prev.min : min,
            max: prev.max === null ? max : prev.max > max ? prev.max : max,
          };
        },
        { min: null, max: null }
      );
    boundry.min = boundry.min !== null ? boundry.min - 5 : 0;
    boundry.min = boundry.min < 0 ? 0 : boundry.min;
    boundry.max = boundry.max !== null ? boundry.max + 5 : 0;
    return boundry;
  };
  const handlePlotLineLegend: SeriesLegendItemClickCallbackFunction =
    useCallback(
      function () {
        if (
          !result?.length ||
          (this.name !== series.sharingProfit.name &&
            this.name !== series.unitDecomposition.name)
        )
          return;
        const legendType =
          this.name === series.sharingProfit.name
            ? PlotLineTypesEnum.SharingProfit
            : PlotLineTypesEnum.UnitDecomposition;
        const isProfitSharingLegendClicked =
          legendType === PlotLineTypesEnum.SharingProfit;
        const xAxis = this.xAxis as any;
        const isVisible = plotLinesVisibility.current[legendType];
        if (isVisible) {
          xAxis.plotLinesAndBands
            .filter(
              (x: any) =>
                x.options.dataType === legendType ||
                x.options.dataType === PlotLineTypesEnum.Both
            )
            .forEach((line: any) => {
              xAxis.removePlotLine(line.id);
            });
          if (
            isProfitSharingLegendClicked
              ? plotLinesVisibility.current[PlotLineTypesEnum.UnitDecomposition]
              : plotLinesVisibility.current[PlotLineTypesEnum.SharingProfit]
          ) {
            (result as PriceTrendResult[])
              .filter(
                (x) => x.unitDecomposition !== null && x.profitSharing !== null
              )
              .forEach((x, idx) => {
                this.xAxis.addPlotLine({
                  id: `${PlotLineTypesEnum.Both}-${idx}`,
                  value: x.date,
                  dashStyle: isProfitSharingLegendClicked ? 'Dot' : 'Solid',
                  color: 'var(--disabledText)',
                  width: x.unitDecomposition !== null ? 2 : 1,
                  dataType: PlotLineTypesEnum.Both,
                  label: {
                    useHTML: true,
                    text: handlePlotLineLabel({
                      ...x,
                      profitSharing:
                        isProfitSharingLegendClicked ||
                        !plotLinesVisibility.current[
                          PlotLineTypesEnum.SharingProfit
                        ]
                          ? null
                          : x.profitSharing,
                      unitDecomposition:
                        !isProfitSharingLegendClicked ||
                        !plotLinesVisibility.current[
                          PlotLineTypesEnum.UnitDecomposition
                        ]
                          ? null
                          : x.unitDecomposition,
                    }),
                  },
                } as XAxisPlotLinesOptions);
              });
          }
        } else {
          (result as PriceTrendResult[])
            .filter((x) => x[legendType] !== null)
            .forEach((x, idx) => {
              const isBoth =
                x.unitDecomposition !== null &&
                x.profitSharing !== null &&
                (isProfitSharingLegendClicked
                  ? plotLinesVisibility.current[
                      PlotLineTypesEnum.UnitDecomposition
                    ]
                  : plotLinesVisibility.current[
                      PlotLineTypesEnum.SharingProfit
                    ]);
              this.xAxis.addPlotLine({
                id: `${legendType}-${idx}`,
                value: x.date,
                dashStyle: isBoth
                  ? 'LongDashDot'
                  : isProfitSharingLegendClicked
                    ? 'Solid'
                    : 'Dot',
                color: 'var(--disabledText)',
                width: x.unitDecomposition !== null ? 2 : 1,
                dataType: isBoth ? PlotLineTypesEnum.Both : legendType,
                label: {
                  useHTML: true,
                  text: handlePlotLineLabel(x),
                },
              } as XAxisPlotLinesOptions);
            });
        }
        plotLinesVisibility.current[legendType] = !isVisible;
      },
      [result]
    );

  return {
    loading: loading,
    data: result as null | PriceTrendResult[],
    series,
    getProfitSharingData,
    getUnitDecompositionData,
    handlePlotLineLabel,
    calcBoundry,
    handlePlotLineLegend,
  };
};
export default usePriceTrend;
