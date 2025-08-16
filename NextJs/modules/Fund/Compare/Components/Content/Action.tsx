import config from 'config';
import { getTimeHM } from 'helpers/utils/date';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
const Action = (props: any) => {
  const { t } = useTranslation();
  if (props.data[config.fundscreenerColumns.forAgahGroup]) return null;
  const isETF = props.data[config.fundscreenerColumns.etf];
  const nationalCode = props.data[config.fundscreenerColumns.nationalCode];
  const reOpeningTime =
    props.data[config.fundscreenerColumns.reOpeningStartTime];
  const handleClick = (e: any) => {
    e.stopPropagation();
    e.preventDefault();
    const url = props.data[config.fundscreenerColumns.website];
    if (!isETF) {
      const target = '_self';
      if (url) window.open(url, target);
    } else {
    }
  };
  return (
    <div id={`action-cell-${nationalCode}`} className="action-cell custom-cell">
      <Button
        ref={(ref: any) => {
          if (!ref) return;
          ref.onclick = handleClick;
        }}
        className={isETF && !!reOpeningTime ? 'etf' : ''}
        disabled={isETF}
        variant="secondary"
      >
        {isETF ? (
          <>
            <span>{t('buy')}</span>
            {!!reOpeningTime && (
              <span className="reopening">
                <span className="dot"></span> {t('reOpening')}{' '}
                {getTimeHM(reOpeningTime)}
              </span>
            )}
          </>
        ) : (
          t('fundWebsite')
        )}
      </Button>
    </div>
  );
};
export default Action;
