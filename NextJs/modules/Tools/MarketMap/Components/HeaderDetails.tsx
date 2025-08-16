import { convertToPageUrl } from 'helpers/utils/string';
import { TrendUp } from 'iconsax-react';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/tools/market-map/details-modal.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import { DataItem } from '../model';

const HeaderDetails = ({
  data,
  handleNavigateToTrade,
}: {
  data: DataItem;
  handleNavigateToTrade: () => void;
}) => {
  const { t } = useTranslation();
  return (
    <>
      <figure className={styles.head_info}>
        {!!data.icon && (
          <div className={styles.icon_wrapper}>
            <CustomImage
              width={38}
              height={38}
              alt={data.alt}
              src={data.icon}
              avatar
            />
          </div>
        )}
        <figcaption className={styles.names}>
          {data.pageUrl ? (
            <CustomLink href={convertToPageUrl(data.pageUrl)}>
              <strong>{data.instrumentName}</strong>
            </CustomLink>
          ) : (
            <strong>{data.instrumentName}</strong>
          )}
          <small>
            {!!data.publisherName && (
              <>
                <span>{data.publisherName}</span> |
              </>
            )}{' '}
            <span>{data.marketName}</span>
          </small>
        </figcaption>
      </figure>
      <div className={styles.content_header}>
        <div className={styles.values}>
          <div className={styles.grid_values_item}>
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
            <div className={styles.value_item_by_label}>
              <label>{t('finalPrice')}</label>
              <span className={styles.wrapper_values}>
                <strong className={styles.value}>
                  <ManageNumber
                    type='number'
                    value={Number(data.closingPriceToday)}

                  />
                </strong>
                <ManageNumber
                  type='number'
                  value={Number(data.closingPriceTodayChangePercent)}
                  option={{
                    suffix: '%',
                  }}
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
                  value={Number(data.tradeQuantity)}
                  tooltipPrefix={t('stock')}
                />
              </span>
            </div>
            <div className={styles.value_item_by_label}>
              <label>{t('tradesValue')}</label>
              <span className={styles.value}>
                <ManageNumber
                  type='bigNum'
                  tooltipPrefix={t('baseCurrency')}
                  value={Number(data.tradeCapital)}
                />
              </span>
            </div>
          </div>
        </div>
        <Button
          className={styles.navigate_technicalpage_btn}
          variant="secondary-square"
          onClick={handleNavigateToTrade}
          icon={<TrendUp size={16} color="var(--textBtn)" />}
        >
          {t('technicalAnalysisTool')}
        </Button>
      </div>
    </>
  );
};

export default HeaderDetails;
