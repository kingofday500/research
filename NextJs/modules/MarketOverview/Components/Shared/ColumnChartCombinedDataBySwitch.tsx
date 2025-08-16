import { mergeClass } from 'helpers/utils/string';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import { TColumnChartProps, TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Switch } from 'react-kod';

const ColumnChartCombinedDataBySwitch = ({
  baseData,
  combinableData,
  id,
  labelSwitch,
  extraButton,
  ...rest
}: {
  baseData: TDataColumnChartComponent[];
  combinableData: TDataColumnChartComponent[];
  labelSwitch: string;
  extraButton?: ReactNode | null;
} & Omit<TColumnChartProps, 'data'>) => {
  const { t } = useTranslation();
  const chartRef = useRef<Highcharts.Chart | null>(null);
  const [checked, setChecked] = useState(false);
  const handleChange = (e: boolean) => {
    setChecked(e);
  };

  useEffect(() => {
    const chart = chartRef.current;
    if (!(combinableData && baseData && chart)) {
      return;
    }
    const combinedData = [
      ...combinableData?.map((item) => ({
        ...item,
        isCombined: true,
      })),
      ...baseData?.map((item) => ({
        ...item,
        isCombined: false,
      })),
    ].sort((a, b) => b.y - a.y);
    const conditionalData = checked
      ? [
        ...combinedData.filter((item) => item.y >= 0).slice(0, 5),
        ...combinedData.filter((item) => item.y <= 0).slice(-5),
      ]
      : baseData.map(item => {
        return {
          ...item,
          isCombined: false,
        }
      });
    chart?.update({
      series: [
        {
          type: 'column',
          data: conditionalData,
        },
      ],
      xAxis: {
        categories: conditionalData
          .sort((a, b) => b.y - a.y)
          .map((item) => item.label),
      },
      yAxis: {
        min: -Math.max(...conditionalData.map((item) => Math.abs(item.y))),
        max: Math.max(...conditionalData.map((item) => Math.abs(item.y))),
      },
    });
  }, [checked]);
  return (
    <div>
      <div className={styles.switchWrapper}>
        <Switch
          onChange={handleChange}
          checked={checked}
          aria-label={t(labelSwitch)}
          id={labelSwitch}
          role="switch"
        />
        <span>{t(labelSwitch)}</span>
        <div className={mergeClass('only-mobile', styles.extraButton)}>
          {extraButton}
        </div>
      </div>
      <ColumnChartPositiveAndNegativeValue
        onChartReady={(ref) => {
          chartRef.current = ref;
        }}
        id={id}
        loading={false}
        data={baseData}
        {...rest}
      />
    </div>
  );
};

export default ColumnChartCombinedDataBySwitch;
