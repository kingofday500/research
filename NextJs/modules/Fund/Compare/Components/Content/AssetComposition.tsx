import { apiMaskAddresses } from 'config/api/addresses';
import { convertToDateTime, toPersianDate } from 'helpers/utils/date';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import context from 'modules/Fund/Compare/Context/CompareContext';
import DateRange from 'modules/Shared/Components/DateRange';
import EmptyList from 'modules/Shared/Components/EmptyList';
import ListItem from 'modules/Shared/Components/ListItem';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/fund/compare/asset-composition.module.scss';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Spinner, Switch, Tooltip } from 'react-kod';
import { FundCompareAsset } from '../../Models/index';
type KeyValue = {
  key: string;
  value: number;
};
interface FormattedData {
  stockPercent: KeyValue;
  cashAndDepositPercent: KeyValue;
  bondPercent: KeyValue;
  fundUnitPercent: KeyValue;
  ccdPercent: KeyValue;
  otherAssetPercent: KeyValue;
  nationalCode: string;
  date: string;
}
const AssetComposition = () => {
  const { t } = useTranslation();
  const ctx = useContext(context);
  const [date, setDate] = useState<Date | null>();
  const [bubbleMode, setBubbleMode] = useState(true);
  const [sortedData, setSortedData] = useState<FormattedData[]>([]);
  const [sort, setSort] = useState<{ key: string; mode: 'asc' | 'desc' }>();
  const [getFunds, loading, res] = useApi<FundCompareAsset[]>();
  const noDataCondition = !res || !res.length;
  const calcPercent = (value: number, nc: string) => {
    if (!value || !res) return 0;
    const largestNum = Object.values(res?.find((c) => c.nationalCode === nc)!)
      .filter((s) => s !== null && typeof s !== 'string')
      .sort((a, b) => parseFloat(b.toString()) - parseFloat(a.toString()));
    return (value * 100) / parseFloat(largestNum.toString());
  };
  const biggestDate: () => string | undefined = () => {
    if (noDataCondition) return '';
    return res
      ?.map((x) => x.date)
      .reduce((maxDate, currentDate) => {
        if (!maxDate || currentDate > maxDate) {
          return currentDate;
        }
        return maxDate;
      });
  };
  const handleSort = (nc: string) => {
    const currentFund = sortedData?.find((c) => c.nationalCode === nc);
    const sorted = Object.fromEntries(
      Object.entries(currentFund!).sort(([, a], [, b]) => {
        if (a.key !== 'date' && a.key !== 'nationalCode') {
          if (sort?.mode === 'asc') {
            if (a.value === null) return 1;
            if (b.value === null) return -1;
            return (a.value as number) - (b.value as number);
          } else {
            if (a.value === null) return 1;
            if (b.value === null) return -1;
            return (b.value as number) - (a.value as number);
          }
        }
        return 0;
      })
    );
    setSortedData((s: any) => {
      return s.map(
        (x: any) =>
          Object.keys(sorted).reduce((acc: any, key) => {
            if (typeof (acc[key] === 'string')) {
              acc[key] = x[key];
            } else {
              acc[key] = {
                key: (x[key as keyof typeof x] as KeyValue).key,
                value: (x[key as keyof typeof x] as KeyValue).value,
              };
            }
            return acc;
          }, {}) as FundCompareAsset
      );
    });
    setSort({ key: nc, mode: sort?.mode === 'asc' ? 'desc' : 'asc' });
  };
  const getClassNamesFor = (name: string) => {
    if (!sort) return '';
    return sort.key === name ? sort.mode : '';
  };
  useEffect(() => {
    setSortedData(
      res?.map((x) => ({
        stockPercent: { key: 'stocks', value: x.stockPercent },
        cashAndDepositPercent: {
          key: 'cashAndDeposit',
          value: x.cashAndDepositPercent,
        },
        bondPercent: { key: 'bonds', value: x.bondPercent },
        fundUnitPercent: {
          key: 'numberOfInvestmentUnits',
          value: x.fundUnitPercent,
        },
        ccdPercent: { key: 'productCertificate', value: x.ccdPercent },
        otherAssetPercent: { key: 'otherAssets', value: x.otherAssetPercent },
        nationalCode: x.nationalCode,
        date: x.date,
      }))!
    );
  }, [loading]);
  useEffect(() => {
    const q = ctx?.fundsInfo
      .map((fund) => `nationalCode=${fund.nationalCode}`)
      .join('&');
    getFunds.get(
      `${apiMaskAddresses.fundCompareAsset}?${q}${date ? `&to=${date.toISOString()}` : ''}`
    );
  }, [ctx?.fundsInfo, date]);

  return (
    <div
      id="asset-composition"
      className={mergeClass(
        styles['asset-composition'],
        'vertical-scroll-bar tab-body'
      )}
    >
      {loading ? (
        <div className="wrapper_loading">
          <Spinner />
        </div>
      ) : (
        <div className={styles.container_chart_and_filter}>
          <div
            className={mergeClass(styles['top-actions'], 'self-start w-100')}
          >
            <DateRange
              // modalId="fullscreen_wrapper"
              values={[null, date ?? convertToDateTime(biggestDate()!)]}
              onChange={(value) => setDate(value[1])}
              max={date}
              disabled={[true, false]}
            />
            {!noDataCondition ? (
              <Switch
                checked={bubbleMode}
                onChange={() => setBubbleMode((s) => !s)}
                label={t('showInBubbles')}
                data-testid="show-in-bubbles"
              />
            ) : null}
          </div>
          {noDataCondition ? (
            <EmptyList text={t('noDataToShow')} />
          ) : (
            <div className={styles['asset-table']}>
              <ListItem<string>
                className={styles.list}
                data={[
                  t('assets'),
                  ...Object.keys(sortedData?.[0] ?? {}).filter(
                    (item) => item !== 'date' && item !== 'nationalCode'
                  ),
                ]}
                renderItem={(item, idx) => {
                  if (idx === 0) {
                    return (
                      <span className={styles['activity-field']}>{item}</span>
                    );
                  }
                  return (
                    <span key={idx}>
                      {t(
                        (
                          sortedData[0][
                            item as keyof (typeof sortedData)[0]
                          ] as KeyValue
                        ).key
                      )}
                    </span>
                  );
                }}
              />
              <div
                className={mergeClass(
                  styles['funds-wrapper'],
                  'vertical-scroll-bar'
                )}
              >
                {sortedData?.map((fund, index) => {
                  const fundItem = ctx?.fundsInfo.find(
                    (f) => f.nationalCode === fund?.nationalCode
                  );
                  return (
                    <div
                      key={index}
                      className={styles['funds-container']}
                      data-testid={`column-${index}`}
                    >
                      <div
                        className={mergeClass(
                          styles.title,
                          getClassNamesFor(fund.nationalCode),
                          styles[`index-${index + 1}`]
                        )}
                        data-testid={`header-cell-${index}`}
                        data-sort={sort?.mode}
                        onClick={() => handleSort(fund.nationalCode as string)}
                      >
                        <span>
                          <ManageNameFund
                            fundData={fundItem}
                            justShowFundSymbol
                          />
                        </span>
                        <div className={styles.to}>
                          {t('till')}{' '}
                          <span data-testid="date-cell">
                            {toPersianDate(fund.date)}
                          </span>
                        </div>
                      </div>
                      <ul className={bubbleMode ? styles.bubble : ''}>
                        {Object.keys(fund).map((x: KeyValue | string, idx) => {
                          if (x !== 'date' && x !== 'nationalCode') {
                            return (
                              <li
                                key={idx}
                                data-testid={`cell-asset`}
                              >
                                {bubbleMode ? (
                                  <Tooltip
                                    fontSize={11}
                                    title={thousondSeparator(
                                      (fund[x as keyof typeof fund] as KeyValue)
                                        .value,
                                      { suffix: '%' }
                                    )}
                                  >
                                    <div
                                      className={styles['circle-shape']}
                                      data-testid="circle-shape"
                                    >
                                      <span
                                        className={mergeClass(
                                          [
                                            !(
                                              fund[
                                                x as keyof typeof fund
                                              ] as KeyValue
                                            ).value,
                                            styles.empty,
                                          ],
                                          `color-${index + 1}`
                                        )}
                                        style={{
                                          width: `${calcPercent((fund[x as keyof typeof fund] as KeyValue).value, fund.nationalCode as string)}%`,
                                          height: `${calcPercent((fund[x as keyof typeof fund] as KeyValue).value, fund.nationalCode as string)}%`,
                                        }}
                                      ></span>
                                    </div>
                                  </Tooltip>
                                ) : (
                                  thousondSeparator(
                                    (fund[x as keyof typeof fund] as KeyValue)
                                      .value,
                                    { suffix: '%' }
                                  )
                                )}
                              </li>
                            );
                          }
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AssetComposition;
