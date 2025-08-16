import { apiMaskAddresses } from 'config/api/addresses';
import GroupColumnChartWithDataList, { TChartSeries } from 'modules/Shared/Components/Charts/GroupColumnChartWithDataList';
import useApi from 'modules/Shared/Hooks/useApi';
import context from 'modules/Stock/Details/Context';
import { Return } from 'modules/Stock/Details/Models';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const StockReturnChart = () => {
  const { instrumentIsin } = useContext(context) ?? {};

  const { t } = useTranslation();

  const [_, loading, result] = useApi<Return>({
    autoGetUrl: `${apiMaskAddresses.stockDetailsReturns}?isin=${instrumentIsin}`,
  });
  const generateReturnData = () => {
    const generateDataArray = (data: any) => {
      return [
        {
          label: t('threeYearNumeric'),
          value: data?.returnOf3YearsAgo,
          e2eId: 'threeYearNumeric',
        },
        {
          label: t('oneYearNumeric'),
          value: data?.returnOf365DaysAgo,
          e2eId: 'oneYearNumeric',
        },
        {
          label: t('sixMonthNumeric'),
          value: data?.returnOf180DaysAgo,
          e2eId: 'sixMonthNumeric',
        },
        {
          label: t('threeMonthNumeric'),
          value: data?.returnOf90DaysAgo,
          e2eId: 'threeMonthNumeric',
        },
        {
          label: t('oneMonthNumeric'),
          value: data?.returnOf30DaysAgo,
          e2eId: 'oneMonthNumeric',
        },
        {
          label: t('oneWeekNumeric'),
          value: data?.returnOf7DaysAgo,
          e2eId: 'oneWeekNumeric',
        },
      ];
    };

    return {
      symbolReturnData: generateDataArray(result?.instrument),
      industryData: generateDataArray(result?.industry),
      stockData: generateDataArray(result?.bourse),
      otcData: generateDataArray(result?.faraBourse),
      currencyData: generateDataArray(result?.currency),
      coinData: generateDataArray(result?.coin),
    };
  };

  const {
    symbolReturnData,
    industryData,
    stockData,
    otcData,
    currencyData,
    coinData,
  } = generateReturnData();

  const chartSeries = [
    {
      name: t('symbol'),
      type: 'column',
      id: 'symbol',
      custom: {
        data: symbolReturnData,
        checkBoxId: 'symbol-chb',
      },
      data: symbolReturnData.map((x) =>
        x.value && x.value > 100
          ? {
              y: 120,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--purple)'],
                ],
              },
            }
          : { y: x.value ?? null }
      ),
      color: 'var(--purple)',
      showInLegend: true,
    },
    {
      name: t('industry'),
      type: 'column',
      id: 'industry',
      custom: {
        data: industryData,
        checkBoxId: 'industry-chb',
      },
      data: industryData.map((x) =>
        x.value && x.value > 100
          ? {
              y: 120,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--turquise)'],
                ],
              },
            }
          : { y: x.value ?? null }
      ),
      color: 'var(--turquise)',
      showInLegend: true,
    },
    {
      name: t('bourse'),
      type: 'column',
      id: 'bourse',
      custom: {
        data: stockData,
        checkBoxId: 'bourse-chb',
      },
      data: stockData.map((x) =>
        x.value && x.value > 100
          ? {
              y: 120,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--orange)'],
                ],
              },
            }
          : { y: x.value ?? null }
      ),
      color: 'var(--orange)',
      showInLegend: true,
    },
    {
      name: t('otc'),
      type: 'column',
      id: 'otc',
      custom: {
        data: otcData,
        checkBoxId: 'otc-chb',
      },
      data: otcData.map((x) =>
        x.value && x.value > 100
          ? {
              y: 120,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--blue)'],
                ],
              },
            }
          : { y: x.value ?? null }
      ),
      color: 'var(--blue)',
      showInLegend: true,
    },
    {
      name: t('dollar'),
      type: 'column',
      id: 'dollar',
      custom: {
        data: currencyData,
        checkBoxId: 'dollar-chb',
      },
      data: currencyData.map((x) =>
        x.value && x.value > 100
          ? {
              y: 120,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--red)'],
                ],
              },
            }
          : { y: x.value ?? null }
      ),
      color: 'var(--red)',
      showInLegend: true,
    },
    {
      name: t('coin'),
      type: 'column',
      id: 'coins',
      custom: {
        data: coinData,
        checkBoxId: 'coins-chb',
      },
      data: coinData.map((x) =>
        x.value && x.value > 100
          ? {
              y: 120,
              color: {
                linearGradient: {
                  x1: 0,
                  x2: 0,
                  y1: 0,
                  y2: 1,
                },
                stops: [
                  [0, 'var(--bg)'],
                  [1, 'var(--green)'],
                ],
              },
            }
          : { y: x.value ?? null }
      ),
      color: 'var(--green)',
      showInLegend: true,
    },
  ];
  return (
    <GroupColumnChartWithDataList
      id="stock-return-chart"
      loading={loading}
      chartSeries={chartSeries as TChartSeries}
    />
  );
};

export default StockReturnChart;
