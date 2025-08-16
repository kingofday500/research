import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { convertToPageUrl } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import styles from 'public/styles/app/fund/best.module.scss';
import { useTranslation } from 'react-i18next';
import { Tag } from 'react-kod';
import { FixedIncomeItem, GoldItem } from '../models';
type Props = {
  data: GoldItem | FixedIncomeItem;
  type: 'Gold' | 'FixedIncome';
  [key: string]: any;
};

const CarouselCard = ({ data, type, ...rest }: Props) => {
  const { t } = useTranslation();

  const redirectToDetails = () => {
    detectingIsMobile() ? window.open(convertToPageUrl(data.pageUrl), '_ blank') : null;
  };
  const manageAlt = useManegeAltImage('fund');

  return (
    <div className={styles['carousel-linkWrapper']} onClick={redirectToDetails}>
      <div className={`${styles['carousel-card']} select_last_card`} {...rest}>
        <CustomImage
          avatar
          src={data.icon}
          width={80}
          height={80}
          alt={manageAlt(data.nickName, data.name)}
        />
        <div className={styles['card-details']}>
          <span className={styles['title']}>
            {type === 'Gold' ? <span>{data.rank}</span> : null}
            {/* <span> */}
            {/* <Tooltip title={data.name}>
                {data.isEtf
                  ? (data as GoldItem).symbol
                  : (data as FixedIncomeItem).nickName}
              </Tooltip> */}
            <ManageNameFund fundData={data} justShowFundSymbol />

            {/* </span> */}
          </span>
          <span className={styles['subtitle']}>
            <span className={styles['label']}>
              {type === 'Gold'
                ? data.name
                : (data as FixedIncomeItem).dividendIntervalPeriod
                  ? ` ${t('profitSharing')} ${(data as FixedIncomeItem).dividendIntervalPeriod
                  } ${t('months')}`
                  : t('withoutProfitSharing')}
            </span>
            {data.isEtf ? (
              <Tag className={styles['card-tag']}>ETF</Tag>
            ) : (
              <Tag className={styles['card-tag']}>{t('mutual')}</Tag>
            )}
          </span>
        </div>
        <div className={styles['card-price']}>
          <span>{t('lastPrice')}:</span>
          <div className={styles['card-price-details']}>
            {/* {data.isEtf ? (
             
            ) : null} */}
            <ManageNumber
              type='number'
              value={
                type === 'Gold'
                  ? (data as GoldItem).lastPrice
                  : (data as FixedIncomeItem).price
              }

            />
          </div>
        </div>
        <div className={styles['card-returns']}>
          <div>
            <span className={styles['card-returns-text']}>1 {t('month')}</span>
            <ManageNumber
              type='number'
              value={data.month}
              option={{

                suffix: '%',

              }}
            />
          </div>
          <span className={styles['card-returns-text']}>{t('returns')}</span>
          <div>
            <span className={styles['card-returns-text']}>1 {t('year')}</span>
            <ManageNumber
              type='number'

              value={data.year}
              option={{

                suffix: '%',

              }}
            />
          </div>
        </div>
        <CustomLink
          className={styles['card-link']}
          href={convertToPageUrl(data.pageUrl) ?? '#'}
          target={'_self'}
        >
          {t('viewFund')}
        </CustomLink>
      </div>
    </div>
  );
};

export default CarouselCard;
