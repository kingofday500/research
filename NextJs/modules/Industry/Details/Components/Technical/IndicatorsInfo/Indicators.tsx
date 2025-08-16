import { navigateTo } from 'config/routes';
import { thousondSeparator } from 'helpers/utils/string';
import { ArrowLeft } from 'iconsax-react';
import { IndicatorAction } from 'modules/Industry/Details/Models';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import {
  IndicatorItem,
  TradingViewIndicatorType,
} from 'modules/Stock/Details/Models';
import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
interface IndicatorProps {
  type: TradingViewIndicatorType;
  data: IndicatorItem[];
}
const Indicators = ({ type, data }: IndicatorProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const navigateToHistory = (d: IndicatorItem) => {
    router.push(
      `${navigateTo.technicalTools}?studytype=${
        d.studyType
      }&studyparams=${JSON.stringify(d.studyParams)}`
    );
  };
  return (
    <div className={'indicators-container vertical-scroll-bar'}>
      <table className={'indicators'}>
        <thead>
          <tr>
            <th className="text-center">
              <span>
                {type === TradingViewIndicatorType.MovingAverage
                  ? t('name')
                  : `${t('name')} ${t('oscillator')} (Oscillator)`}
              </span>
            </th>
            <th>
              <span>{t('amount')}</span>
            </th>
            <th>
              <span>{t('action')}</span>
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((x) => (
            <tr key={x.id} id={`indicator-${x.id}`}>
              <td>
                <span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: x.title
                        .replace(
                          t('simple'),
                          `<span style="color:var(--blue);">${t(
                            'simple'
                          )}</span>`
                        )
                        .replace(
                          t('exponential'),
                          `<span style="color:var(--orange);">${t(
                            'exponential'
                          )}</span>`
                        ),
                    }}
                  ></span>{' '}
                  {!!x.tooltip && <InfoTooltip title={x.tooltip} />}
                </span>
              </td>
              <td>
                <span dir="ltr">{thousondSeparator(x.value)}</span>
              </td>
              <td>
                {(() => {
                  switch (x.action) {
                    case IndicatorAction.Buy:
                      return <span className="buy">{t('buy')}</span>;
                    case IndicatorAction.Sell:
                      return <span className={'sell'}>{t('sell')}</span>;
                    default:
                      return <span className={'neutral'}>{t('neutral')}</span>;
                  }
                })()}
              </td>
              <td>
                {!!x.studyType && (
                  <Button
                    title={x.studyType}
                    className={'btn-nav'}
                    variant="link"
                    onClick={() => navigateToHistory(x)}
                    ariaLabel={x.studyType}
                  >
                    <ArrowLeft size={18} />
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Indicators;
