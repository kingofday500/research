import infoDescription from 'config/api/realData/tooltipInfo.json';
import { mergeClass } from 'helpers/utils/string';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/cashflow.module.scss';
import { useTranslation } from 'react-i18next';
import { Card, Select } from 'react-kod';
import useInOutCashFlowData from '../../../Hooks/useInOutCashFlowIndustryData';
import CombinationLineAndCandleChart from '../../Shared/CombinationLineAndCandleChart';

const MainCashFlow = ({ chartId }: { chartId: string }) => {
  const {
    lineData,
    candleData,
    options,
    valueSelect,
    setValueSelect,
    chartRef,
  } = useInOutCashFlowData();
  const { t } = useTranslation();
  return (
    <Card
      title={
        <div className={mergeClass('only-desktop', styles.tooltipWrapper)}>
          <Title as="h4" children="netInOutCashFlowCurrent" />
          <InfoTooltip title={infoDescription.netInOutCashFlowStock} />
        </div>
      }
    >
      <CombinationLineAndCandleChart
        chartId={chartId}
        ref={chartRef}
        compareWithIndexIndustry={true}
        height={300}
        extraFilterField={
          <Select
            value={valueSelect}
            onChange={(v) => setValueSelect(v)}
            className={'industryCashflowSelect'}
          >
            {options?.map((option) => (
              <Select.Option key={option.value} value={option.value}>
                {option.label}
              </Select.Option>
            ))}
          </Select>
        }
        data={{
          lineData,
          candleData,
        }}
      />
      <div className={styles.netFlowContainer}>
        {t('netFlow')} :{' '}
        <ManageNumber
          type='bigNum'
          option={{ prefix: t("baseCurrency") }}
          className={styles.netFlowNumber}
          value={Number(lineData?.[lineData?.length! - 1]?.[1])}
        />
      </div>
    </Card>
  );
};

export default MainCashFlow;
