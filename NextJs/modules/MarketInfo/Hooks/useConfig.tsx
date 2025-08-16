import {
  ColDef,
  GridApi,
  GridReadyEvent,
  SortDirection,
} from 'ag-grid-community';
import { CustomCellRendererProps } from 'ag-grid-react';
import infoDescription from 'config/api/realData/tooltipInfo.json';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { toPersianDate } from 'helpers/utils/date';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import {
  changeQueryString,
  convertToQueryStrins,
  getQueryStrings,
} from 'helpers/utils/queryString';
import { thousondSeparator } from 'helpers/utils/string';
import NegativePositiveProgressCell from 'modules/Shared/Components/Cells/NegativePositiveProgressCell';
import TechnicalStatusCell from 'modules/Shared/Components/Cells/TechnicalStatusCell';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import RedGreenText from 'modules/Shared/Components/RedGreenText';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/market-info/market-info.module.scss';
import { useCallback, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import DefaultCell from '../Components/DefaultCell';
import EffectOnIndex from '../Components/EffectOnIndexCell';
import HeaderByInfo from '../Components/HeaderByInfo';
import SymbolCell from '../Components/SymbolCell';
import VolumeToOneMonthAverageCell from '../Components/VolumeToOneMonthAverageCell';
import { ObjectTabsEnum, TMarketInfoTab } from '../models';

const effect_on_index_tab = 'effectOnIndex';
const useConfig = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const gridApi = useRef<GridApi | null>(null);
  const defaultMinWidth = detectingIsMobile() ? 80 : 120;
  const defaultMaxWidth = detectingIsMobile() ? 120 : undefined;
  const rowCell: ColDef = {
    headerName: t('row'),
    field: 'row',
    valueGetter: 'node.rowIndex + 1',
    sortable: false,
    maxWidth: 70,
    minWidth: 60,
    //pinned: "right"
  };
  const symbolCell: ColDef = {
    field: 'symbol',
    headerName: t('symbol'),
    cellRenderer: SymbolCell,
    flex: detectingIsMobile() ? undefined : 1,
    width: detectingIsMobile() ? 130 : undefined,
    minWidth: detectingIsMobile() ? undefined : 230,
    sortable: true,
    pinned: detectingIsMobile() ? 'right' : undefined,
    comparator(valueA, valueB, nodeA, nodeB, isDescending) {
      if (typeof valueA === 'undefined' || valueA === null)
        return isDescending ? -1 : 1;
      if (typeof valueB === 'undefined' || valueB === null)
        return isDescending ? 1 : -1;
      return valueA.toString().localeCompare(valueB.toString(), 'fa');
    },
  };
  const fundCell: ColDef = {
    field: 'symbol',
    headerName: t('fund'),
    cellRenderer: SymbolCell,
    flex: detectingIsMobile() ? undefined : 1,
    width: detectingIsMobile() ? 130 : undefined,
    minWidth: detectingIsMobile() ? undefined : 150,
    pinned: detectingIsMobile() ? 'right' : undefined,
    comparator(valueA, valueB, nodeA, nodeB, isDescending) {
      if (typeof valueA === 'undefined' || valueA === null)
        return isDescending ? -1 : 1;
      if (typeof valueB === 'undefined' || valueB === null)
        return isDescending ? 1 : -1;
      return valueA.toString().localeCompare(valueB.toString(), 'fa');
    },
  };
  const fundType: ColDef = {
    field: 'fundType',
    headerName: t('fundType'),
    cellRenderer: DefaultCell,
    minWidth: detectingIsMobile() ? 100 : 120,
    flex: 1,
  };
  const lastPriceCell: ColDef = {
    field: 'lastPrice',
    headerName: t('lastPrice'),
    flex: 1,
    minWidth: 120,
    cellRenderer: (params: CustomCellRendererProps) => (
      <LiveDataValue
        event={WebSocketEvents.stockLastPrice}
        prop="lastPrice"
        type="simple"
        id={params.data.instrumentIsin}
        value={params.value}
      />
    ),
  };
  const lastPriceChangePercentCell: ColDef = {
    field: 'lastPriceChangePercent',
    headerName: `%  ${t('lastPrice')}`,
    flex: 1,
    minWidth: 120,
    cellRenderer: (params: CustomCellRendererProps) => (
      <LiveDataValue
        event={WebSocketEvents.stockLastPrice}
        prop="lastPriceChangePercent"
        id={params.data.instrumentIsin}
        value={params.value}
        type="percent"
        // options={{
        //   applyColorFirstRender:true,
        //   suffix:"%"
        // }}
      />
    ),
  };
  const closePriceCell: ColDef = {
    field: 'closingPriceToday',
    headerName: t('finalPrice'),
    flex: 1,
    minWidth: 120,
    cellRenderer: (params: CustomCellRendererProps) => (
      <LiveDataValue
        event={WebSocketEvents.stockClosePrice}
        prop="closePrice"
        id={params.data.instrumentIsin}
        value={params.value}
        type="simple"
      />
    ),
  };
  const closePriceChangePercentCell: ColDef = {
    field: 'closingPriceTodayChangePercent',
    headerName: `%  ${t('finalPrice')}`,
    flex: 1,
    minWidth: 120,
    cellRenderer: (params: CustomCellRendererProps) => (
      <LiveDataValue
        event={WebSocketEvents.stockClosePrice}
        prop="closePriceChangePercent"
        id={params.data.instrumentIsin}
        value={params.value}
        type="percent"
        // options={{
        //   applyColorFirstRender:true,
        //    suffix:"%"
        // }}
      />
    ),
  };
  const defaultSort = useMemo(() => {
    const col = router.query.col;
    const sort = router.query.sort;
    return col && sort
      ? {
          col: col as string,
          sort: sort as string,
        }
      : null;
  }, []);

  const tabs = useMemo(() => {
    const res: TMarketInfoTab[] = [];
    res.push({
      key: ObjectTabsEnum.stocks,
      children: [
        {
          key: effect_on_index_tab,
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            symbolCell,
            {
              field: 'affect',
              headerName: t('effectOnIndex'),
              flex: 1,
              minWidth: 130,
              cellRenderer: EffectOnIndex,
              sortable: true,
              comparator(valueA, valueB, nodeA, nodeB, isDescending) {
                const marketNameA = nodeA.data.marketName;
                const marketNameB = nodeB.data.marketName;

                const nameComparison = marketNameA.localeCompare(marketNameB);
                if (nameComparison !== 0) return nameComparison;

                if (valueA == null && valueB != null)
                  return isDescending ? -1 : 1;
                if (valueB == null && valueA != null)
                  return isDescending ? 1 : -1;

                return isDescending
                  ? Math.abs(valueA) - Math.abs(valueB)
                  : Math.abs(valueB) - Math.abs(valueA);
              },
            },
            lastPriceCell,
            lastPriceChangePercentCell,
            closePriceCell,
            closePriceChangePercentCell,
          ],
        },
        {
          key: 'returns',
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            symbolCell,
            lastPriceChangePercentCell,
            closePriceChangePercentCell,
            {
              field: 'returnOf7DaysAgo',
              headerName: t('oneWeekNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
            },
            {
              field: 'returnOf30DaysAgo',
              headerName: t('oneMonthNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
            },
            {
              field: 'returnOf90DaysAgo',
              headerName: t('threeMonthNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
            },
            {
              field: 'returnOf180DaysAgo',
              headerName: t('sixMonthNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
            },
            {
              field: 'returnOf365DaysAgo',
              headerName: t('oneYearNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
            },
            {
              field: 'returnOf3YearsAgo',
              headerName: t('threeYearNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
            },
          ],
        },
        {
          key: 'tradesAndMarket',
          title: t('tradesAndMarket'),
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            symbolCell,
            lastPriceCell,
            lastPriceChangePercentCell,
            {
              field: 'tradeCapital',
              headerName: t('tradesValue'),
              // cellRenderer: NumberCell,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
              minWidth: 120,
            },
            {
              field: 'tradeQuantity',
              headerName: t('tradesVolume'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="bigNum"
                  tooltipPrefix={t('stock')}
                  {...params}
                />
              ),
              minWidth: 120,
            },
            {
              field: 'suspiciousValue',
              headerName: t('volumeToMonthlyAverage'),
              cellRenderer: VolumeToOneMonthAverageCell,
              minWidth: 170,
            },
            {
              field: 'ownershipChangePercentage',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('transferOfOwnership'),
                tooltipText: infoDescription.transferOfOwnership,
              },
              minWidth: detectingIsMobile() ? 110 : 120,
              maxWidth: 120,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  {...params}
                />
              ),
            },
            {
              field: 'marketCapital',
              headerName: t('marketValue'),
              //cellRenderer: NumberCell,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
              minWidth: 140,
            },
            {
              field: 'floatingStockCapital',
              headerName: t('floatingValue'),
              //cellRenderer: NumberCell,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
              minWidth: 140,
            },
            {
              field: 'floatingStocksPercent',
              headerName: `%  ${t('floating')}`,
              minWidth: defaultMinWidth,
              maxWidth: 120,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  {...params}
                />
              ),
            },
          ],
        },
        {
          key: 'realTransactions',
          title: t('realTransactions'),
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            symbolCell,
            lastPriceChangePercentCell,
            closePriceChangePercentCell,
            {
              field: 'maximumCashFlow',
              // headerName: t('cashFlowing'),
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('cashFlowing'),
                tooltipText: infoDescription.realCashFlowWithoutDay,
                
              },
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" redGreenColor {...params} />
              ),
              minWidth: 150,
            },
            {
              field: 'individualBuyPerCapita',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('purchasePerCapita'),
                tooltipText: infoDescription.perCapitaBuy,
              },
              minWidth: defaultMinWidth,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
            },
            {
              field: 'individualSellPerCapita',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('salesPerCapita'),
                tooltipText: infoDescription.perCapitaSell,
              },
              minWidth: detectingIsMobile() ? 90 : 120,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
            },
            {
              field: 'customerPowerByFormula',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('buyPower'),
                tooltipText: infoDescription.realBuyPower,
              },
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="number" {...params} />
              ),
            },
            {
              field: 'individualBuyMinusSellPerCapital',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('netRealBuy'),
                tooltipText: infoDescription.netRealBuy,
              },
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber redGreenColor type="bigNum" {...params} />
              ),
              minWidth: 150,
            },
          ],
        },
        {
          key: 'buySellQueues',
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            symbolCell,
            lastPriceCell,
            lastPriceChangePercentCell,
            closePriceCell,
            closePriceChangePercentCell,
            {
              field: 'queueVolume',
              headerName: t('queueVolume'),
              minWidth: 100,
              cellRenderer: (params: CustomCellRendererProps) => {
                return (
                  <ManageNumber
                    type="bigNum"
                    tooltipPrefix={t('stock')}
                    {...params}
                  />
                );
              },
            },
            {
              field: 'queueValue',
              headerName: t('queueQuantity'),
              minWidth: 120,
              cellRenderer: (params: CustomCellRendererProps) => {
                return <ManageNumber type="bigNum" {...params} />;
              },
            },
            {
              field: 'tradeCapital',
              headerName: t('tradesValue'),
              minWidth: 120,
              cellRenderer: (params: CustomCellRendererProps) => {
                return <ManageNumber type="bigNum" {...params} />;
              },
            },
            {
              field: 'scaleTitle',
              headerName: t('scale'),
              cellRenderer: DefaultCell,
              flex: 1,
              maxWidth: 130,
              minWidth: 110,
            },
          ],
        },
      ],
    });
    res.push({
      key: ObjectTabsEnum.fund,
      children: [
        {
          key: 'returns',
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            fundCell,
            fundType,
            lastPriceChangePercentCell,
            closePriceChangePercentCell,
            {
              field: 'week',
              headerName: t('oneWeekNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              maxWidth: detectingIsMobile() ? defaultMaxWidth : 150,
              minWidth: defaultMinWidth,
              flex: 1,
            },
            {
              field: 'month',
              headerName: t('oneMonthNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              maxWidth: detectingIsMobile() ? defaultMaxWidth : 150,
              minWidth: !detectingIsMobile() ? defaultMinWidth : undefined,
            },
            {
              field: 'threeMonth',
              headerName: t('threeMonthNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              maxWidth: detectingIsMobile() ? defaultMaxWidth : 150,
              minWidth: !detectingIsMobile() ? defaultMinWidth : undefined,
            },
            {
              field: 'sixMonth',
              headerName: t('sixMonthNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              maxWidth: detectingIsMobile() ? defaultMaxWidth : 150,
              minWidth: !detectingIsMobile() ? defaultMinWidth : undefined,
            },
            {
              field: 'year',
              headerName: t('oneYearNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              maxWidth: detectingIsMobile() ? defaultMaxWidth : 150,
              minWidth: !detectingIsMobile() ? defaultMinWidth : undefined,
            },
            {
              field: 'threeYear',
              headerName: t('threeYearNumeric'),
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="number"
                  option={{ suffix: '%' }}
                  redGreenColor
                  {...params}
                />
              ),
              maxWidth: detectingIsMobile() ? defaultMaxWidth : 150,
              minWidth: defaultMinWidth,
            },
          ],
        },
        {
          key: 'tradesAndMarket',
          title: t('tradesAndMarket'),
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            fundCell,
            fundType,
            lastPriceCell,
            lastPriceChangePercentCell,
            {
              field: 'tradeCapital',
              headerName: t('tradesValue'),
              minWidth: 120,
              maxWidth: defaultMaxWidth,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
            },
            {
              field: 'tradeQuantity',
              headerName: t('tradesVolume'),
              minWidth: 120,
              maxWidth: defaultMaxWidth,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber
                  type="bigNum"
                  tooltipPrefix={t('stock')}
                  {...params}
                />
              ),
            },
            {
              field: 'nav',
              headerName: t('netAssetValue'),
              minWidth: 140,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
            },
          ],
        },
        {
          key: 'realTransactions',
          columns: [
            ...(detectingIsMobile() ? [] : [rowCell]),
            fundCell,
            fundType,
            lastPriceChangePercentCell,
            closePriceChangePercentCell,
            {
              field: 'maximumCashFlow',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('cashFlowing'),
                tooltipText: infoDescription.realCashFlowWithoutDay,
              },
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" redGreenColor {...params} />
              ),
              minWidth: 170,
            },
            {
              field: 'individualBuyPerCapita',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('purchasePerCapita'),
                tooltipText: infoDescription.perCapitaBuy,
              },
              minWidth: defaultMinWidth,
              maxWidth: defaultMaxWidth,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
            },
            {
              field: 'individualSellPerCapita',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('salesPerCapita'),
                tooltipText: infoDescription.perCapitaSell,
              },
              minWidth: detectingIsMobile() ? 90 : 120,
              maxWidth: defaultMaxWidth,
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
            },
            {
              field: 'customerPowerByFormula',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('buyPower'),
                tooltipText: infoDescription.realBuyPower,
              },
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" {...params} />
              ),
              minWidth: 80,
              maxWidth: 100,
            },
            {
              field: 'individualBuyMinusSellPerCapital',
              headerComponent: HeaderByInfo,
              headerComponentParams: {
                displayName: t('netRealBuy'),
                tooltipText: infoDescription.netRealBuy,
              },
              cellRenderer: (params: CustomCellRendererProps) => (
                <ManageNumber type="bigNum" redGreenColor {...params} />
              ),
              minWidth: 180,
            },
          ],
        },
      ],
    });
    if (isFeatureConfirmed(featuresEnum.market_info_industry)) {
      res.push({
        key: ObjectTabsEnum.industry,
        children: [
          {
            key: 'effectsOnMarket',
            columns: [
              ...(detectingIsMobile() ? [] : [rowCell]),
              {
                field: 'name',
                headerName: t('industry'),
                cellRenderer: DefaultCell,
                minWidth: 215,
                flex: 1,
              },
              {
                field: 'changePercentageRelativeToPreviousDay',
                headerName: `% ${t('change')}`,
                flex: 1,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    redGreenColor
                    value={params.value}
                  />
                ),
                minWidth: defaultMinWidth,
              },
              {
                field: 'technicalId',
                headerName: t('technicalState'),
                flex: 1,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <TechnicalStatusCell
                    detectColorBy={params.value}
                    text={params.data.technical}
                  />
                ),
                minWidth: 150,
              },
              {
                field: 'tradeCapital',
                headerName: t('tradesValue'),
                flex: 1,
                minWidth: 120,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" {...params} />
                ),
              },
              {
                field: 'marketCapital',
                headerName: t('marketValue'),
                flex: 1,
                minWidth: 150,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" {...params} />
                ),
              },
              {
                field: 'scaleTitle',
                headerName: t('scale'),
                cellRenderer: DefaultCell,
                flex: 1,
                minWidth: defaultMinWidth,
              },
              {
                field: 'stockCount',
                headerName: t('sharesCount'),
                cellRenderer: DefaultCell,
                flex: 1,
                minWidth: detectingIsMobile() ? 100 : 120,
              },
              {
                field: 'stockCount',
                headerName: t('positiveAndNegativeShares'),
                flex: 1,
                minWidth: 180,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <NegativePositiveProgressCell
                    positive={{
                      max: params.value,
                      value: params.data.stockPositiveCount,
                    }}
                    negative={{
                      max: params.value,
                      value: params.data.stockNegativeCount,
                    }}
                  />
                ),
              },
            ],
          },
          {
            key: 'returns',
            columns: [
              ...(detectingIsMobile() ? [] : [rowCell]),
              {
                field: 'name',
                headerName: t('industry'),
                cellRenderer: DefaultCell,
                minWidth: 215,
                flex: 1,
              },
              {
                field: 'changePercentageRelativeToPreviousDay',
                headerName: `% ${t('change')}`,
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    redGreenColor
                    value={params.value}
                  />
                ),
              },
              {
                field: 'returnOf7DaysAgo',
                headerName: t('oneWeekNumeric'),
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    option={{ suffix: '%' }}
                    redGreenColor
                    {...params}
                  />
                ),
              },
              {
                field: 'returnOf30DaysAgo',
                headerName: t('oneMonthNumeric'),
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    option={{ suffix: '%' }}
                    redGreenColor
                    {...params}
                  />
                ),
              },
              {
                field: 'returnOf90DaysAgo',
                headerName: t('threeMonthNumeric'),
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    option={{ suffix: '%' }}
                    redGreenColor
                    {...params}
                  />
                ),
              },
              {
                field: 'returnOf180DaysAgo',
                headerName: t('sixMonthNumeric'),
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    option={{ suffix: '%' }}
                    redGreenColor
                    {...params}
                  />
                ),
              },
              {
                field: 'returnOf365DaysAgo',
                headerName: t('oneYearNumeric'),
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    option={{ suffix: '%' }}
                    redGreenColor
                    {...params}
                  />
                ),
              },
              {
                field: 'returnOf3YearsAgo',
                headerName: t('threeYearNumeric'),
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    option={{ suffix: '%' }}
                    redGreenColor
                    {...params}
                  />
                ),
              },
            ],
          },
          {
            key: 'realTransactions',
            columns: [
              ...(detectingIsMobile() ? [] : [rowCell]),
              {
                field: 'name',
                headerName: t('industry'),
                cellRenderer: DefaultCell,
                flex: 1,
                minWidth: 215,
              },
              {
                field: 'changePercentageRelativeToPreviousDay',
                headerName: `% ${t('change')}`,
                flex: 1,
                minWidth: defaultMinWidth,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    redGreenColor
                    value={params.value}
                  />
                ),
              },
              {
                field: 'cashFlow',
                headerName: t('cashFlowing'),
                flex: 1,
                minWidth: 180,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="bigNum"
                    redGreenColor
                    value={params.value}
                  />
                ),
              },
              {
                field: 'buyPerCapita',
                headerName: t('purchasePerCapita'),
                flex: 1,
                minWidth: 110,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" value={params.value} />
                ),
              },
              {
                field: 'sellPerCapita',
                headerName: t('sellPerCapita'),
                flex: 1,
                minWidth: 110,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" value={params.value} />
                ),
              },
              {
                field: 'customerPowers',
                headerName: t('buyPower'),
                flex: 1,
                minWidth: 110,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" value={params.value} />
                ),
              },
              {
                field: 'individualBuyMinusSellCapitals',
                headerName: t('netRealBuy'),
                flex: 1,
                minWidth: 160,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" value={params.value} />
                ),
              },
            ],
          },
        ],
      });
    }
    if (isFeatureConfirmed(featuresEnum.market_info_options)) {
      res.push({
        key: ObjectTabsEnum.option,
        children: [
          {
            key: 'callAndPutOptions',
            columns: [
              ...(detectingIsMobile() ? [] : [rowCell]),
              {
                field: 'optionName',
                headerName: t('optionName'),
                minWidth: 140,
                flex: 1,
                cellRenderer: SymbolCell,
              },
              {
                field: 'tradeCapital',
                headerName: t('tradesValue'),
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" value={params.value} />
                ),
                minWidth: 100,
                flex: 1,
              },
              lastPriceCell,
              lastPriceChangePercentCell,
              {
                field: 'strikePrice',
                headerName: t('priceApplied'),
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="number" value={params.value} />
                ),
                minWidth: 90,
                flex: 1,
              },
              {
                field: 'openPosition',
                headerName: t('openInterests'),
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="number" value={params.value} />
                ),
                minWidth: 140,
                flex: 1,
              },
              {
                field: 'differencePercentage',
                headerName: t('changeOpenPositionsPercent'),
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber
                    type="number"
                    option={{ suffix: '%' }}
                    redGreenColor
                    {...params}
                  />
                ),
                minWidth: 170,
                flex: 1,
              },
              {
                field: 'suspiciousValue',
                headerName: t('volumeToWeekAverage'),
                cellRenderer: VolumeToOneMonthAverageCell,
                minWidth: 150,
                flex: 1,
              },
              {
                field: 'tradeQuantity',
                headerName: t('tradesVolume'),
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="number" value={params.value} />
                ),
                minWidth: 100,
                flex: 1,
              },
              {
                field: 'endDate',
                headerName: t('dueDate'),
                cellRenderer: (params: CustomCellRendererProps) => (
                  <DefaultCell value={toPersianDate(params.value)!} />
                ),
                minWidth: 100,
                flex: 1,
              },
            ],
          },
          {
            key: 'baseSymbol',
            columns: [
              ...(detectingIsMobile() ? [] : [rowCell]),
              {
                field: 'symbol',
                headerName: t('symbol'),
                minWidth: defaultMinWidth,
                flex: 1,
                cellRenderer: SymbolCell,
              },
              {
                field: 'tradeCapital',
                headerName: t('tradesValue'),
                minWidth: 100,
                flex: 1,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="bigNum" value={params.value} />
                ),
              },
              {
                field: 'buyOpenPosition',
                headerName: t('openInterestsAnBuyPercent'),
                minWidth: 220,
                flex: 1,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <div className={styles.openPosisionField}>
                    <ManageNumber
                      type="number"
                      redGreenColor
                      value={params.value}
                    />
                    <RedGreenText value={params.data.buyOpenPositionPercentage}>
                      (
                      {thousondSeparator(
                        params.data.buyOpenPositionPercentage,
                        { suffix: '%' }
                      )}
                      )
                    </RedGreenText>
                  </div>
                ),
              },
              {
                field: 'sellOpenPosition',
                headerName: t('openInterestsAndSellPercent'),
                minWidth: 220,
                flex: 1,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <div className={styles.openPosisionField}>
                    <ManageNumber type="number" value={params.value} />
                    <RedGreenText
                      value={params.data.sellOpenPositionPercentage}
                    >
                      (
                      {thousondSeparator(
                        params.data.sellOpenPositionPercentage,
                        { suffix: '%' }
                      )}
                      )
                    </RedGreenText>
                  </div>
                ),
              },
              {
                field: 'tradeQuantity',
                headerName: t('tradesVolume'),
                minWidth: 100,
                flex: 1,
                cellRenderer: (params: CustomCellRendererProps) => (
                  <ManageNumber type="number" value={params.value} />
                ),
              },
            ],
          },
        ],
      });
    }
    if (defaultSort)
      for (let obj of res) {
        for (let cat of obj.children!)
          cat.columns =
            cat.columns?.map((x) =>
              x.field === defaultSort.col
                ? {
                    ...x,
                    sort: defaultSort.sort as SortDirection,
                  }
                : x
            ) ?? [];
      }
    return res;
  }, []);
  const defaultObjectTab = useMemo(() => {
    const tab = router.query.object;
    switch (tab) {
      case ObjectTabsEnum.fund:
        return ObjectTabsEnum.fund;
      case ObjectTabsEnum.stocks:
        return ObjectTabsEnum.stocks;
      case ObjectTabsEnum.industry:
        return ObjectTabsEnum.industry;
      case ObjectTabsEnum.option:
        return ObjectTabsEnum.option;
      default:
        return ObjectTabsEnum.stocks;
    }
  }, []);
  const defaultCategoryTab = useMemo(() => {
    const tab = router.query.category;
    if (tab) return tab as string;
    return tabs.find((x) => x.key === defaultObjectTab)?.children?.[0].key!;
  }, []);
  const defaultColDef = useMemo<ColDef>(
    () => ({
      filter: false,
      resizable: false,
      suppressMenu: true,
      suppressMovable: true,
      minWidth: 50,
      sortingOrder: ['desc', 'asc'],
      flex: 1,
    }),
    []
  );
  const initialColumns = useMemo(
    () =>
      tabs
        .find((x) => x.key === defaultObjectTab)
        ?.children?.find((x) => x.key === defaultCategoryTab)?.columns!,
    []
  );
  const onSortChanged = useCallback((params: any) => {
    const col = params.columns[params.columns.length - 1];
    let queries = getQueryStrings();
    queries.col = col.colId;
    queries.sort = col.sort;
    changeQueryString(
      `${window.location.href.split('?')[0]}?${convertToQueryStrins(queries)}`
    );
  }, []);
  const onGridReady = useCallback((e: GridReadyEvent) => {
    if (!e) return;
    gridApi.current = e.api;
  }, []);
  return {
    gridApi,
    tabs,
    defaultColDef,
    defaultObjectTab,
    defaultCategoryTab,
    initialColumns,
    effect_on_index_tab,
    onSortChanged,
    onGridReady,
  };
};
export default useConfig;
