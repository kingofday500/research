import { apiMaskAddresses } from 'config/api/addresses';
import { IndustryDetailsContext } from 'modules/Industry/Details/Context';
import GroupColumnChartWithDataList, {
  TChartSeries,
} from 'modules/Shared/Components/Charts/GroupColumnChartWithDataList';
import useApi from 'modules/Shared/Hooks/useApi';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Return } from '../../Models';

interface ICheckboxStates {
  [key: string]: boolean;
}

const IndustryReturn = () => {
  const { t } = useTranslation();
  const { isin } = useContext(IndustryDetailsContext) ?? {};
  const [_, loading, result] = useApi<Return>({
    autoGetUrl: `${apiMaskAddresses.industryDetailsReturns}?isin=${isin}`,
  });
  const generateReturnData = () => {
    const generateDataArray = (data: any) => {
      return [
        { label: t('threeYearNumeric'), value: data?.returnOf3YearsAgo },
        { label: t('oneYearNumeric'), value: data?.returnOf365DaysAgo },
        { label: t('sixMonthNumeric'), value: data?.returnOf180DaysAgo },
        { label: t('threeMonthNumeric'), value: data?.returnOf90DaysAgo },
        { label: t('oneMonthNumeric'), value: data?.returnOf30DaysAgo },
        { label: t('oneWeekNumeric'), value: data?.returnOf7DaysAgo },
      ];
    };
    return {
      industryReturnData: generateDataArray(result?.industry),
      stockData: generateDataArray(result?.bourse),
      otcData: generateDataArray(result?.faraBourse),
    };
  };
  const [checkboxStates, setCheckboxStates] = useState<ICheckboxStates>({
    industry: true,
    stock: true,
    otc: true,
  });

  const { industryReturnData, stockData, otcData } = generateReturnData();
  const chartSeries = [
    {
      name: t('industry'),
      type: 'column',
      id: 'industry',
      custom: {
        data: industryReturnData,
        checkBoxId: 'industry-chb',
      },
      data: industryReturnData.map((x) =>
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
                  [1, 'var(--orange)'],
                ],
              },
            }
          : { y: x.value ?? null }
      ),
      color: 'var(--orange)',
      showInLegend: true,
    },
  ];

  return (
    <GroupColumnChartWithDataList
      id="industry-return-chart"
      loading={loading}
      chartSeries={chartSeries as TChartSeries}
    />
  );
};
export default IndustryReturn;
