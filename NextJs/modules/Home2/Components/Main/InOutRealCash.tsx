import { mergeClass } from 'helpers/utils/string';
import PushAnimation from 'modules/Shared/Components/PushAnimation';
import CombinedProgressBars from 'modules/Shared/Components/CombinedProgressBar';
import classes from 'public/styles/app/home2/main/in-out-real-cash.module.scss';
import { useTranslation } from 'react-i18next';
import { useContext } from 'react';
import HomeContext from '../../Context';
import isNan from 'helpers/utils/isNan';
import { conditionalColor } from 'helpers/utils/color';
export const InOutRealCash = () => {
  const { t } = useTranslation();
  const homeCtx = useContext(HomeContext);
  return (
    <div className={mergeClass(classes.inOutRealCash, 'only-desktop')}>
      <section>
        <span className={classes.title}>{t('inOutRealCash')}</span>
        <big style={{ color: conditionalColor(homeCtx?.cashFlow) }}>
          <PushAnimation
            type="upDownChange"
            value={homeCtx?.cashFlow}
            options={{ decimalLength: 0, prefix: t('baseCurrency') }}
          />
        </big>
      </section>
      {!isNan(homeCtx?.cashFlow) &&
        !isNan(homeCtx?.individualBuyValue) &&
        !isNan(homeCtx?.individualSellValue) && (
          <CombinedProgressBars
            height={7}
            items={[
              {
                percent:
                  (homeCtx?.individualBuyValue! * 100) /
                  (homeCtx?.individualBuyValue! +
                    homeCtx?.individualSellValue!),
                color: 'var(--green)',
              },
              {
                percent:
                  (Math.abs(homeCtx?.individualSellValue!) * 100) /
                  (homeCtx?.individualBuyValue! +
                    homeCtx?.individualSellValue!),
                color: 'var(--red)',
              },
            ]}
          />
        )}
    </div>
  );
};
