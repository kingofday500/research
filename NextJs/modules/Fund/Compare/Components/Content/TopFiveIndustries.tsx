import { toPersianDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import context from 'modules/Fund/Compare/Context/CompareContext';
import EmptyBarChart from 'modules/Shared/Components/EmptyBarChart';
import styles from 'public/styles/app/fund/compare/top-five-industries.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Spinner, Switch, Tooltip } from 'react-kod';
import useTopFiveIndustries from '../../Hooks/useTopFiveIndustries';
import { TopIndustriesResult } from '../../Models/index';
import { mergeClass } from 'helpers/utils/string';

const TopFiveIndustries = () => {
  const { t } = useTranslation();
  const ctx = useContext(context);
  const [bubbleMode, setBubbleMode] = useState(true);
  const [sortedData, setSortedData] = useState<TopIndustriesResult>();
  const [sort, setSort] = useState<{ key: string; mode: 'asc' | 'desc' }>();
  const [loading, data] = useTopFiveIndustries();
  const noDataCondition = !data?.items.length;
  const handleSort = (nc: string) => {
    const sorted = [...(data?.items || [])];
    sorted.sort((a, b) => {
      const aValue = a.values[nc];
      const bValue = b.values[nc];
      if (sort?.mode === 'asc') {
        if (aValue === null) return 1;
        if (bValue === null) return -1;
        return aValue! - bValue!;
      } else {
        if (aValue === null) return 1;
        if (bValue === null) return -1;
        return bValue! - aValue!;
      }
    });
    setSortedData((s) => ({
      ...s!,
      items: sorted,
    }));
    setSort({ key: nc, mode: sort?.mode === 'asc' ? 'desc' : 'asc' });
  };
  const getClassNamesFor = (name: string) => {
    if (!sort) return '';
    return sort.key === name ? sort.mode : '';
  };
  const calcPercent = (value: number | null, nc: string) => {
    let largestNum = 0;
    data?.items.forEach((item) => {
      const values = Object.values(item.values) as (number | null)[];
      const max = Math.max(
        ...(values.filter((value) => value !== null) as number[])
      );
      if (max > largestNum) {
        largestNum = max;
      }
    });
    return (value! * 100) / largestNum;
  };
  return (
    <div
      id="top-five-industries"
      className={mergeClass(
        styles['top-five-industries'],
        'vertical-scroll-bar tab-body',
        [noDataCondition, styles.topFiveJustify]
      )}
    >
      <div className={styles.container_chart_and_filter}>
        {!noDataCondition ? (
          <Switch
            checked={bubbleMode}
            onChange={() => setBubbleMode((s) => !s)}
            label={t('showInBubbles')}
          />
        ) : null}
        {loading ? (
          <div className="wrapper_loading">
            <Spinner />
          </div>
        ) : noDataCondition ? (
          <EmptyBarChart text={t('noDataToShow')} />
        ) : (
          <div className="vertical-scroll-bar">
            <table>
              <thead className={styles.funds}>
                <tr>
                  <th
                    className={mergeClass(
                      styles['fund-column'],
                      styles['activity-field']
                    )}
                  >
                    {t('activityField')}
                  </th>
                  {ctx?.fundsInfo.map((fund, idx) => (
                    <th
                      className={mergeClass(
                        styles['fund-column'],
                        getClassNamesFor(fund.nationalCode)
                      )}
                      key={idx}
                      onClick={() => handleSort(fund.nationalCode)}
                    >
                      <div className={styles[`index-${idx + 1}`]}>
                        <span className={styles['fund-name']}>
                          {fund.symbol ? fund.symbol : fund.name}
                        </span>
                        <span className={styles.date}>
                          {t('till')} {toPersianDate(data?.dates[idx]!)}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(sortedData ?? data)?.items.map((item) => {
                  if (Object.values(item.values).every((c) => c === null))
                    return;
                  return (
                    <tr key={item.key}>
                      <td>
                        <span>{item.title}</span>
                      </td>
                      {ctx?.fundsInfo.map((fund, didx) => (
                        <td
                          key={didx}
                          className={mergeClass(styles.values, [
                            bubbleMode,
                            styles.bubble,
                          ])}
                        >
                          <span>
                            {bubbleMode ? (
                              <div className={styles['circle-shape']}>
                                <span
                                  className={mergeClass(
                                    [
                                      !item.values[fund.nationalCode],
                                      styles.empty,
                                    ],
                                    `color-${didx + 1}`
                                  )}
                                  style={{
                                    width: `${calcPercent(item.values[fund.nationalCode]!, fund.nationalCode)! ?? 0}%`,
                                    height: `${calcPercent(item.values[fund.nationalCode]!, fund.nationalCode)! ?? 0}%`,
                                  }}
                                >
                                  <Tooltip
                                    fontSize={11}
                                    title={thousondSeparator(
                                      item.values[fund.nationalCode],
                                      { suffix: '%' }
                                    )}
                                  />
                                </span>
                              </div>
                            ) : (
                              thousondSeparator(
                                item.values[fund.nationalCode],
                                {
                                  suffix: '%',
                                }
                              )
                            )}
                          </span>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopFiveIndustries;
