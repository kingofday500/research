import { getOffsetInDays, toPersianDate } from 'helpers/utils/date';
import { convertToPageUrl } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/option/market-map/details-modal.module.scss';
import { useTranslation } from 'react-i18next';
import { TDataItem } from '../../Models';

const HeaderDetails = ({ data }: { data: TDataItem }) => {
  const { t } = useTranslation();
  return (
    <>
      <figure className={styles.head_info}>
        {!!data.icon && (
          <div className={styles.icon_wrapper}>
            <CustomImage
              width={38}
              height={38}
              alt={data.name}
              src={data.icon}
              avatar
            />
          </div>
        )}
        <figcaption className={styles.names}>
          {data.pageUrl ? (
            <CustomLink href={convertToPageUrl(data.pageUrl)}>
              <strong>{data.name}</strong>
            </CustomLink>
          ) : (
            <strong>{data.name}</strong>
          )}
          <small>
            <span>{data.symbol}</span> | <span>{t("option")}</span>
          </small>
        </figcaption>
      </figure>
      <div className={styles.content_header}>
        <div className={styles.values}>
          <div className={styles.grid_values_item}>
            <div className={styles.value_item_by_label}>
              <label>{t('priceApplied')}</label>
              <span className={styles.value}>
                <ManageNumber
                  type='bigNum'
                  tooltipPrefix={t('stock')}
                  value={Number(data.strikePrice)}
                />
              </span>
            </div>
            <div className={styles.value_item_by_label}>
              <label>{t('lastPrice')}</label>
              <span className={styles.wrapper_values}>
                <strong className={styles.value}>
                  <ManageNumber
                    type='number'
                    value={Number(data.lastPrice)}
                  />
                </strong>
                <ManageNumber
                  type='number'
                  value={Number(data.lastPriceChangePercent)}
                  option={{
                    suffix: '%',
                  }}
                />
              </span>
            </div>
          </div>
          <div className={styles.grid_values_item}>
            <div className={styles.value_item_by_label}>
              <label>{t('finalPrice')}</label>
              <span className={styles.wrapper_values}>
                <strong className={styles.value}>
                  <ManageNumber
                    type='number'
                    value={Number(data.closingPrice)}
                  />
                </strong>
                <ManageNumber
                  type='number'
                  value={Number(data.closingPriceChangePercent)}
                  option={{
                    suffix: '%',
                  }}
                />
              </span>
            </div>
            <div className={styles.value_item_by_label}>
              <label>{t('tradesValue')}</label>
              <span className={styles.value}>
                <ManageNumber
                  type='bigNum'
                  tooltipPrefix={t('stock')}
                  value={Number(data.transactionValue)}

                />
              </span>
            </div>
          </div>
          <div className={styles.grid_values_item}>
            <div className={styles.value_item_by_label}>
              <label>{t('tradesVolume')}</label>
              <span className={styles.value}>
                <ManageNumber
                  type='bigNum'
                  tooltipPrefix={t('stock')}
                  value={Number(data.tradedQuantity)}
                />
              </span>
            </div>
            {data.endDate && (
              <div className={styles.value_item_by_label}>
                <label>{t('dueDate')}</label>
                <span className={`${styles.value} ${styles.dueDate}`}>
                  {toPersianDate(data.endDate ?? null)}
                  <small className={styles.dueDateDays}>
                    {getOffsetInDays(data.endDate)}{" "}
                    {t('day')}
                  </small>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default HeaderDetails;
