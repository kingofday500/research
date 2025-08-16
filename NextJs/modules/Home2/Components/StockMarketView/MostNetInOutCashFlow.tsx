import { navigateToMarketOverview } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { TColumnChartData } from 'modules/MarketOverview/models';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import { useRouter } from 'next/router';
import classes from 'public/styles/app/home2/stockMarketView/most-in-out-cash-flow.module.scss';
import { useTranslation } from 'react-i18next';
import { Spinner } from 'react-kod';
export const MostNetInOutCashFlow = ({
  hovered,
  loading,
  data,
}: {
  hovered: boolean;
  loading: boolean;
  data: TDataColumnChartComponent[];
}) => {
  const { t } = useTranslation();
  const { push } = useRouter();
  return (
    <BoxFloating
      className={mergeClass(classes.mostNetInOutCashFlow, 'only-desktop', [
        hovered,
        classes.hovered,
      ])}
      //isChangePosition={hovered}
      top={hovered ? "calc(50% - 310px)" :"calc(50% - 234px)"}
      left={hovered ? "calc(50% - 440px)" : "calc(50% - 367px)"}
      duration={18}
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
          {t('mostNetInOutCashFlow')}
        </span>
        {loading ? (
          <div className="center">
            <Spinner />
          </div>
        ) : (
          <ColumnChartPositiveAndNegativeValue
            height={182}
            className="instrument_cashFlow"
            id="instrument_cashFlow"
            data={data}
          />
        )}
      </div>
    </BoxFloating>
  );
};
