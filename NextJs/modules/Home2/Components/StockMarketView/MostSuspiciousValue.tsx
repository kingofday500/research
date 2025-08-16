import { navigateToMarketOverview } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import { useRouter } from 'next/router';
import classes from 'public/styles/app/home2/stockMarketView/most-suspiciouse-value.module.scss';
import { useTranslation } from 'react-i18next';
import { Spinner } from 'react-kod';
const CHART_ID = 'most-suspicious-value';
export const MostSuspiciousValue = ({
  loading,
  data,
  hovered,
}: {
  loading: boolean;
  hovered: boolean;
  data?: TDataColumnChartComponent[];
}) => {
  const { t } = useTranslation();
  const { push } = useRouter();
  // const customTooltip = (data: any, y: any) => {
  //   return ` <div style="font-size:.8125rem;display:flex;justify-content:space-between;gap:10px;min-width:100px">
  //      ${formatNumber(data.tradeQuantity, {
  //        prefix: '',
  //      })}
  //     <span>${t('volumeDay')}</span>
  //     </div>
  //     `;
  // };
  return (
    <BoxFloating
      className={mergeClass(classes.mostSuspiciouseValue, 'only-desktop', [
        hovered,
        classes.hovered,
      ])}
      zIndex={11}
      //isChangePosition={hovered}
      top={hovered ? "calc(50% + 70px)" : "calc(50% + 30px)"}
      left={hovered ? "calc(50% - 440px)" : "calc(50% - 314px)"}
      duration={11}
    >
      <div className={classes.wrapper}>
        <span
          className={classes.label}
          onClick={() => {
            push(
              navigateToMarketOverview({
                marketTab: 'stocks',
                scrollTo: 'cashflow-column-stock-overview',
              })
            );
          }}
          role="button"
        >
          {t('mostSuspiciousVolume')}
        </span>
        {loading ? (
          <div className="center">
            <Spinner />
          </div>
        ) : (
          <ColumnChartAbsoluteValue
            //customTooltip={customTooltip}
            id={CHART_ID}
            loading={false}
            color="var(--blue)"
            height={168}
            visibleDataLabels
            yAxisLabelVisible={false}
            data={data?.filter((x) => !!x.pageUrl)}
          />
        )}
      </div>
    </BoxFloating>
  );
};
