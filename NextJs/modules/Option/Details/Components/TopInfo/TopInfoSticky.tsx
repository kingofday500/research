import CtxOptionDetails from 'modules/Option/Details/CtxOptionDetails';
import CustomImage from 'modules/Shared/Components/CustomImage';
import RepeatIcon from 'modules/Shared/Components/Icons/RepeatIcon';
import InstrumentState from 'modules/Shared/Components/InstrumentState';
import LinkButton from 'modules/Shared/Components/LinkButton';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useRemoveShadowInHeader from 'modules/Shared/Hooks/useRemoveShadowInHeader';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { OptionEnum } from 'modules/Shared/Models/option';
import styles from 'public/styles/app/option/details/top-info-sticky-option.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

interface IProps {
  isIntersecting: boolean;
  firstRenderRef: boolean;
}
const TopInfoSticky = ({ isIntersecting, firstRenderRef }: IProps) => {
  const { topInfo, instrumentIsin } = useContext(CtxOptionDetails) ?? {};
  const manageAlt = useManegeAltImage('stock');
  const { t } = useTranslation();

  const manageClass = ` ${styles.topInfoSticky}   ${isIntersecting
    ? styles.topInfoStickyShow
    : styles.topInfoStickyHide
    }`;
  useRemoveShadowInHeader(isIntersecting);

  return (
    <div
      className={manageClass}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
      }
    >
      <div className={styles.baseInfo}>
        {!firstRenderRef && (
          <CustomImage
            avatar
            avatarCharacter={topInfo?.optionName ?? ""}
            size="small"
            src={topInfo?.icon ?? null}
            width={24}
            height={24}
            alt={manageAlt(topInfo?.optionName!)}
            loading="eager"
            priority
          />
        )}
        <span className={styles.label}>{topInfo?.optionName}</span>
        <span > | </span>
        <span className={styles.label}>{topInfo?.optionType ? topInfo?.optionType === OptionEnum.buy ? t("buyOption") : t("sellOption") : "-"}</span>

        <InstrumentState className='only-desktop' data={topInfo?.status} />
      </div>



      <div className="vertical-scroll-bar only-desktop">
        <div className={styles.prices}>
          <div >
            <span >
              {t('lastPrice')}
            </span>
            <div>
              <LiveDataValue
                value={topInfo?.lastPrice ?? 0}
                className={styles.priceValue}
                type="upDownChange"
                event={WebSocketEvents.stockLastPrice}
                id={instrumentIsin as string}
                prop="lastPrice"
                data-e2e-id="lastPrice"
              />

              <LiveDataValue
                type="percent"
                value={topInfo?.lastPriceChangePercent ?? 0}
                event={WebSocketEvents.stockLastPrice}
                id={instrumentIsin as string}
                prop="lastPriceChangePercent"
                data-e2e-id="lastPriceChangePercent"
              />

            </div>
          </div>
          <div >
            <span >
              {t('finalPrice')}
            </span>
            <div>

              <LiveDataValue
                value={topInfo?.closingPriceToday ?? 0}
                type="upDownChange"
                className={styles.priceValue}
                event={WebSocketEvents.stockClosePrice}
                id={instrumentIsin as string}
                prop="closePrice"
                data-e2e-id="closePrice"
              />

              <LiveDataValue
                type="percent"
                value={
                  topInfo?.closingPriceTodayChangePercent ?? 0
                }
                event={WebSocketEvents.stockClosePrice}
                id={instrumentIsin as string}
                prop="closePriceChangePercent"
                data-e2e-id="closePriceChangePercent"
              />

            </div>
          </div>
          <div >
            <span >
              {t('priceApplied')}
            </span>
            <div>
              <ManageNumber
                type='number'
                value={topInfo?.strikePrice}
                className={styles.priceValue}
                data-e2e-id="priceApplied"
              />

            </div>
          </div>
        </div>
      </div>

      <div>
        <LinkButton
          size="medium"
          variant="secondary"
          target={'_blank'}
          disabled={!topInfo?.buyUrl}
          href={topInfo?.buyUrl ?? '#'}
          icon={<RepeatIcon color="currentColor" size={12} />}
        >
          {t('buySell')}
        </LinkButton>
      </div>
    </div>
  );
};

export default TopInfoSticky;
