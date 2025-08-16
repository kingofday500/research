import { apiMaskAddresses } from 'config/api/addresses';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import {
  checkExpireDate,
  convertDateOnlyToFaDate,
  convertFaDateToDateTime,
  convertToDateTime,
} from 'helpers/utils/date';
import GroupColumnChartWithDataList, {
  TChartSeries,
} from 'modules/Shared/Components/Charts/GroupColumnChartWithDataList';
import CustomDatePicker from 'modules/Shared/Components/CustomDatePicker';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/fund/shared/operation.module.scss';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Switch } from 'react-kod';
import { OperationTrend, TOperation } from '../Models';
const isIndexEnabled = isFeatureConfirmed(featuresEnum.fund_operation_index);

const Operation2 = ({ data ,nationalCode}: { data: TOperation ,nationalCode:string}) => {
  const { fundDate, activityStartDate } = data;
  const { t } = useTranslation();
  const [date, setDate] = useState<string>(
    convertDateOnlyToFaDate(fundDate) ?? ''
  );
  const minDate = useMemo(
    () => convertToDateTime(activityStartDate),
    [activityStartDate]
  );
  const enDate = useMemo(() => {
    if (date) {
      return convertFaDateToDateTime(date)?.getTime();
    }
    return null;
  }, [date]);
  const [differ, toggleDiffer] = useState(false);
  const [http, loading, result] = useApi<OperationTrend>();
  const isIndexFund = 'index' in (result ?? {});
  const isStock = 'stock' in (result ?? {});

  useEffect(() => {
    const enDate = convertFaDateToDateTime(date);
    if (
      !enDate ||
      enDate?.getTime() >= new Date().getTime() ||
      (minDate && enDate?.getTime() < minDate?.getTime())
    )
      return;
    http.get(
      `${apiMaskAddresses.fundDetailsOperationTrend}?nationalCode=${nationalCode}&dateTime=${enDate?.toISOString()}`
    );
  }, [date]);

  const dataItem = useMemo(
    () => [
      {
        label: t('fromStartingActivity'),
        value: {
          fund: result?.fund?.allTime ?? null,
          index: result?.index?.allTime ?? null,
          stock: result?.stock?.allTime ?? null,
        },
      },
      {
        label: t('threeYearNumeric'),
        value: {
          fund: result?.fund?.threeYear ?? null,
          index: result?.index?.threeYear ?? null,
          stock: result?.stock?.threeYear ?? null,
        },
      },
      {
        label: t('oneYearNumeric'),
        value: {
          fund: result?.fund?.year ?? null,
          index: result?.index?.year ?? null,
          stock: result?.stock?.year ?? null,
        },
      },
      {
        label: t('sixMonthNumeric'),
        value: {
          fund: result?.fund?.sixMonth ?? null,
          index: result?.index?.sixMonth ?? null,
          stock: result?.stock?.sixMonth ?? null,
        },
      },
      {
        label: t('threeMonthNumeric'),
        value: {
          fund: result?.fund?.threeMonth ?? null,
          index: result?.index?.threeMonth ?? null,
          stock: result?.stock?.threeMonth ?? null,
        },
      },
      {
        label: t('oneMonthNumeric'),
        value: {
          fund: result?.fund?.month ?? null,
          index: result?.index?.month ?? null,
          stock: result?.stock?.month ?? null,
        },
      },
      {
        label: t('oneWeekNumeric'),
        value: {
          fund: result?.fund?.week ?? null,
          index: result?.index?.week ?? null,
          stock: result?.stock?.week ?? null,
        },
      },
    ],
    [result]
  );

  const series = useMemo(() => {
    return differ
      ? [
          {
            name: t('fundPerformanceDifference'),
            type: 'column',
            id: 'fundPerformanceDifference',
            visible: true,
            custom: {
              data: dataItem.map((x) => {
                return {
                  value: (x.value.fund ?? 0) - (x.value.index ?? 0),
                  label: x.label,
                };
              }),
              checkBoxId: 'fundPerformanceDifference-chb',
            },
            data: dataItem.map((x) =>
              (x.value.fund ?? 0) - (x.value.index ?? 0) &&
              Math.abs((x.value.fund ?? 0) - (x.value.index ?? 0)) > 100
                ? {
                    y: 100,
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
                : {
                    y:
                      x.value.fund !== null && x.value.index !== null
                        ? x.value.fund - x.value.index
                        : 0,
                  }
            ),
            color: 'var(--purple)',
            showInLegend: false,
          },
        ]
      : [
          {
            name: t('symbol'),
            type: 'column',
            id: 'symbol',
            visible: isStock,
            custom: {
              data: dataItem.map((x) => {
                return {
                  label: x.label,
                  value: x.value.stock,
                };
              }),
              checkBoxId: 'symbol-chb',
            },
            data: dataItem.map((x) =>
              x.value.stock && x.value.stock > 100
                ? {
                    y: 100,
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
                : { y: x.value.stock ?? null }
            ),
            color: 'var(--purple)',
            showInLegend: false,
          },
          {
            name: 'NAV',
            type: 'column',
            id: 'fund',
            visible: true,
            custom: {
              data: dataItem.map((x) => {
                return {
                  label: x.label,
                  value: x.value.fund,
                };
              }),
              checkBoxId: 'fund-chb',
            },
            data: dataItem.map((x) =>
              x.value.fund && x.value.fund > 100
                ? {
                    y: 100,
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
                : { y: x.value.fund ?? null }
            ),
            color: 'var(--turquise)',
            showInLegend: false,
          },
          {
            name: t('index'),
            type: 'column',
            id: 'index',
            custom: {
              data: dataItem.map((x) => {
                return {
                  label: x.label,
                  value: x.value.index,
                };
              }),
              checkBoxId: 'index-chb',
            },
            visible: isIndexEnabled && isIndexFund && !differ,
            data: dataItem.map((x) =>
              x.value.index && x.value.index > 100
                ? {
                    y: 100,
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
                : { y: x.value.index ?? null }
            ),
            color: 'var(--orange)',
            showInLegend: false,
          },
        ];
  }, [differ, isStock, loading]);

  return (
    <div className={styles.fund_operation} id="operation">
      <div className={styles.wrapper}>
        <div className={styles.title}>
          <span />
          {isIndexEnabled && (
            <div className={styles.toggle}>
              <Switch
                checked={differ}
                onChange={() => toggleDiffer((s) => !s)}
              />
              <label>{t('performanceDifference')}</label>
            </div>
          )}
          {/* <CustomLegends chart={chartRef.current} legends={legends} /> */}
        </div>
        <GroupColumnChartWithDataList
          id="fund-return-chart"
          loading={loading}
          chartSeries={series.filter((item) => item.visible) as TChartSeries}
        />
      </div>
      <div className={styles['dates-wrapper']}>
        <CustomDatePicker
          key="operation-dt"
          hasError={
            !enDate ||
            enDate > new Date().getTime() ||
            (!!minDate && enDate < minDate?.getTime()) ||
            checkExpireDate(convertFaDateToDateTime(date))
          }
          label={t('toDate')}
          value={date}
          ariaLabel={t('datePicker')}
          onChange={(dt) => {
            if (checkExpireDate(convertFaDateToDateTime(dt))) return;
            setDate(dt ?? '');
          }}
          disabled={loading}
        />
      </div>
    </div>
  );
};

export default Operation2;
