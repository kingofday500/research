import { apiMaskAddresses } from 'config/api/addresses';
import { substractDate, toPersianDate } from 'helpers/utils/date';
import { thousondSeparator } from 'helpers/utils/string';
import { StockChart } from 'highcharts/highstock';
import ChartFilter from 'modules/MarketOverview/Components/Shared/ChartFilter';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import CustomImage from 'modules/Shared/Components/CustomImage';
import useApi from 'modules/Shared/Hooks/useApi';
import { TAddQueryParams } from 'modules/Shared/Hooks/useManageQueryParams';
import { ChartFilterProps, ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/home2/global-prices-modal.module.scss';
import { useRef, useState,useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Select, Spinner } from 'react-kod';
import { THistorical, IGlobalPrices, TGlobalPricesItem } from '../../Models';
import GlobalPriceChart from './GlobalPriceChart';
type TQueryParams = {
  code: string | undefined;
  type: string | undefined;
  compareValue: string | undefined;
};
type TProps = {
  globalPricesData: IGlobalPrices | null;
  baseData: TGlobalPricesItem | undefined;
  hasRatio?: boolean;
  onClose: () => void;
  baseCurrency: string | undefined;
  open: boolean;
  addQueryParams: TAddQueryParams<TQueryParams>;
} & TQueryParams;

const GlobalPricesModal = ({
  baseData,
  onClose,
  open,
  baseCurrency,
  globalPricesData,
  code,
  compareValue,
  addQueryParams,
  type,
}: TProps) => {
  const { t } = useTranslation();
  const chartRef = useRef<StockChart | null>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<string | null>(null);
  const compareOptions: TGlobalPricesItem[] = Object.keys(globalPricesData!)
    .filter((key) => key.includes(type as string))
    .reduce((obj, key) => {
      return Object.assign(obj, globalPricesData![key as keyof IGlobalPrices]);
    }, []);
  const [_, loading, historicalData] = useApi<THistorical>({
    autoGetUrl: `${apiMaskAddresses.historicalCurrency}?code=${code}&type=${type as string
      }`,
  });
  const [getCompareHistorical, compareLoading, compareHistoricalData] =
    useApi<THistorical>({
      autoGetUrl:
        compareValue &&
        `${apiMaskAddresses.historicalCurrency}?code=${compareValue}&type=${type as string
        }`,


    });
  const prevYear = substractDate({ offset: 1, type: 'year' });
  const [filter, setFilter] = useState<ChartFilterProps>({
    dates: [prevYear, new Date()],
    range: ChartRangeType.OneYear,
  });

  let min = filter.dates[0]?.getTime();
  let max = filter.dates[1]?.getTime();

  const handleChangeCompareValue = (compareValue: string) => {
    addQueryParams({ compareValue });
    getCompareHistorical.get(
      `${apiMaskAddresses.historicalCurrency}?code=${compareValue}&type=${type as string
      }`
    );
  };

  // fetch api
  useEffect(() => {
    if (
      historicalData && compareHistoricalData && historicalData[historicalData.length - 1].value &&
      compareHistoricalData[compareHistoricalData.length - 1]?.value
    ) {
      setRatio(
        (
          historicalData[historicalData.length - 1].value /
          compareHistoricalData[compareHistoricalData.length - 1].value
        ).toFixed(2)
      );
    }
  }, [compareHistoricalData]);


  return (
    <div className={styles.wrapper}>
      <Modal
        fullscreen
        id="global-prices-modal"
        className={`${styles.modal} ${Number(baseData?.priceChange) > 0
          ? styles['green-back']
          : baseData?.priceChange === 0
            ? styles['gray-back']
            : styles['red-back']
          }`}
        open={open}
        onClose={onClose}
      >
        <AuthOverlay />

        {baseData && (
          <>
            <div className={styles.title}>
              <CustomImage
                avatar
                next
                width={36}
                height={36}
                src={baseData?.icon!}
                alt={baseData?.nameFa ?? 'currency-image'}
              />{' '}
              {baseData?.nameFa}
            </div>
            <div className={styles.top_section}>
              <div className={styles.price_container}>
                <div>
                  <p className={styles.label_value}>
                    {new Date(baseData?.dateTime ?? '').setHours(0, 0, 0, 0) ===
                      new Date().setHours(0, 0, 0, 0)
                      ? t('todayRate')
                      : `${t('rate')} ${toPersianDate(baseData?.dateTime ?? '')}`}
                  </p>
                  <div className={styles.price}>
                    <span>{thousondSeparator(baseData?.closingPrice)}</span>
                    <span>
                      {thousondSeparator(baseData?.priceChangePercent, {
                        suffix: '%',
                        addPositiveSign: true,
                      })}
                    </span>
                  </div>
                </div>
                <div>
                  <p className={styles.label_value}>
                    {t('changeFromYesterday')}
                  </p>
                  <div className={styles.change_from_yesterday}>
                    {thousondSeparator(baseData?.priceChange, {
                      addPositiveSign: true,
                    })}
                  </div>
                </div>
              </div>

              <div className={styles.left_side}>
                <div className={styles.compare_container}>
                  <div className={styles.dropdown_title}>
                    <span className={styles.compare_active}></span>
                    <span className={styles.label_value}>
                      {' '}
                      {t('compareToPrice')} :
                    </span>
                  </div>
                  <Select
                    listClassName="vertical-scroll-bar"
                    value={compareValue}
                    allowClear
                    popupTargetId="global-prices-modal-content"
                    placeholder={t('dropDownSelect')}
                    onChange={handleChangeCompareValue}
                  >
                    {compareOptions
                      .filter((c) => c.code !== baseData?.code)
                      .map((item: any, idx: number) => (
                        <Select.Option
                          key={idx}
                          value={item.code}
                          text={item.nameFa}
                        >
                          {item.nameFa}
                        </Select.Option>
                      ))}
                  </Select>
                  {/* {compare ? <span className="compare-active"></span> : null} */}
                </div>
                {ratio ? (
                  <div className={styles.ratio}>
                    <p className={styles.label_value}>{t('ratio')}</p>
                    <div className={styles.value_ratio}>
                      {ratio}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </>
        )}
        <div className="chart" ref={wrapper}>
          {loading || compareLoading ? (
            <Spinner />
          ) : (
            <>
              <GlobalPriceChart
                data={historicalData}
                height={wrapper.current?.clientHeight! - 70}
                min={min}
                max={max}
                baseCurrency={baseCurrency}
                baseData={baseData}
                compareHistoricalData={compareHistoricalData}
                compareOptions={compareOptions}
                compareValue={compareValue}
                loading={loading}
                onChartReady={(chart) => (chartRef.current = chart)}
              />
              <ChartFilter
                disabledDatePicker
                min={
                  historicalData?.length
                    ? new Date(historicalData?.[0].key)
                    : null
                }
                max={
                  historicalData?.length
                    ? new Date(historicalData?.[historicalData?.length - 1].key)
                    : null
                }
                filter={filter}
                setFilter={setFilter}
                startDate={
                  historicalData?.length
                    ? new Date(historicalData[0].key)
                    : null
                }
                lastDate={
                  historicalData?.length
                    ? new Date(historicalData[historicalData?.length - 1].key)
                    : null
                }
                ranges={[
                  ChartRangeType.OneMonth,
                  ChartRangeType.ThreeMonths,
                  ChartRangeType.SixMonths,
                  ChartRangeType.OneYear,
                  ChartRangeType.All,
                ]}
              />
            </>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default GlobalPricesModal;
