import { convertToPageUrl } from 'helpers/utils/string';
import { TIndexAffetItem } from 'modules/Home2/Models';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/home/index-affects-card.module.scss';
import { useTranslation } from 'react-i18next';
import CustomImage from '../../../Shared/Components/CustomImage';
import CustomLink from '../../../Shared/Components/CustomLink';

const IndexAffectsCard = ({ data }: { data: TIndexAffetItem }) => {
  const manageAlt = useManegeAltImage('stock');
  const { t } = useTranslation();
  return (
    <CustomLink
      className={styles.small_card}
      href={convertToPageUrl(data.pageUrl!)}
      target={'_self'}
    >
      <div className={styles.profile}>
        <CustomImage
          alt={manageAlt(data?.symbol)}
          src={data?.icon!}
          width={36}
          height={36}
          avatar
        />
        <div className={styles.profile_label}>
          <span className={styles.label}>{data.symbol}</span>
          <LiveDataValue
            event={WebSocketEvents.stockLastPrice}
            prop="lastPriceChangePercent"
            id={data?.instrumentIsin}
            type="percent"
            value={data?.lastPriceChangePercent!}
          />
        </div>
      </div>
      <div className={styles.value}>
        <LiveDataValue
          event={WebSocketEvents.stockLastPrice}
          prop="lastPrice"
          id={data?.instrumentIsin}
          type="upDownChange"
          value={data?.lastPrice!}
          options={{ prefix: t('baseCurrency') }}
        />
        <ManageNumber
          type='number'
          value={data.affect}
          redGreenColor
        />
      </div>
    </CustomLink>
  );
};

export default IndexAffectsCard;
