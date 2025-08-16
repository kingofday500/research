import { navigateToMarketOverview } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import InOutCashFlow from 'modules/Shared/Components/InOutCashFlow';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import useIsMobile from 'modules/Shared/Hooks/useIsMobile';
import { useRouter } from 'next/router';
import classes from 'public/styles/app/home2/stockMarketView/in-out-cash-flow.module.scss';
import { useTranslation } from 'react-i18next';
import { Spinner } from 'react-kod';

const NetInOutCashFlow = ({
  hovered,
  loading,
  data,
}: {
  hovered: boolean;
  loading: boolean;
  data: {
    value: number;
    date: number;
  }[];
}) => {
  const { t } = useTranslation();
  const { push } = useRouter();
  const isMobile = useIsMobile();
  return (
    <BoxFloating
      className={mergeClass(classes.netInOutCashFlow, [
        hovered,
        classes.hovered,
      ])}
      zIndex={12}
      //isChangePosition={hovered}
      top={hovered ? "calc(50% - 350px)" : "calc(50% - 268px)"}
      left={hovered ? "calc(50% + 46px)" : "calc(50% + 6px)"}
      duration={12}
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
          <span>
            {t('net')} <span className="only-desktop">{t('flow')} </span>
            {t('inOutCash')}
          </span>

          <ChevronLeftIcon className="only-mobile" />
        </span>

        {loading ? (
          <div className="center">
            <Spinner />
          </div>
        ) : (
          <>
            {!!data.length && (
              <section className={mergeClass(classes.lastValue, 'only-mobile')}>
                <ManageNumber
                  type='bigNum'
                  option={{ prefix: t('baseCurrency') }}
                  redGreenColor
                  value={data?.[data?.length! - 1]?.value}
                />
              </section>
            )}
            <InOutCashFlow
              id="net-in-out-cash-flow"
              height={isMobile ? 35 : 140}
              mobileHeight={35}
              visibleXAxis={isMobile ? false : true}
              visibleYAxis={isMobile ? false : true}
              data={data}
              numberWrapperClassName={classes.number}
            />
          </>
        )}
      </div>
    </BoxFloating>
  );
};
export default NetInOutCashFlow;
