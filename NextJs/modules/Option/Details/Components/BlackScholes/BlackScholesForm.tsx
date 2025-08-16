import styles from 'public/styles/app/option/details/black-scholes.module.scss';
import { ChangeEvent, FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Input } from 'react-kod';
import useBlackScholesTableData from '../../Hooks/useBlackScholesTableData';
import { IBshBaseData } from '../../Models';

interface FormData {
  underlyingAssetPrice: number;
  strikePrice: number;
  dayDiff: number;
  rateOfReturn: number;
  volatility: number;
}

const BlackScholesForm= ({ data }: { data: IBshBaseData }) => {
  const { t } = useTranslation();
 const { fetchData } = useBlackScholesTableData();
  const [formData, setFormData] = useState<FormData>({
    underlyingAssetPrice: data?.lastPrice,
    strikePrice: data?.strikePrice,
    dayDiff: data?.dayDiff,
    rateOfReturn: data?.rateOfReturn,
    volatility: data?.volatility,
  });

const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: parseFloat(value) || 0, 
  }));
};


  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    fetchData({
      underlyingAssetPrice: formData.underlyingAssetPrice,
      rateOfReturn: formData.rateOfReturn,
      volatility: formData.volatility,
    });
  };
  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <Input
        label={t('baseAssetsPrice')}
        type="number"
        name="underlyingAssetPrice"
        value={formData.underlyingAssetPrice}
        onChange={handleChange}
        suffix={t('baseCurrency')}
      />

      <Input
        label={t('priceApplied')}
        type="number"
        name="strikePrice"
        value={formData.strikePrice}
        onChange={handleChange}
        disabled
        suffix={t('baseCurrency')}
      />

      <Input
        label={t('dateTillDue')}
        type="number"
        name="dayDiff"
        value={formData.dayDiff}
        onChange={handleChange}
        disabled
        suffix={t('baseCurrency')}
      />

      <Input
        label={t('rateOfReturn')}
        type="number"
        name="rateOfReturn"
        value={formData.rateOfReturn}
        onChange={handleChange}
        suffix="%"
      />

      <Input
        label={t('volatility')}
        type="number"
        name="volatility"
        value={formData.volatility}
        onChange={handleChange}
        suffix="%"
      />

      <Button type="submit" className={styles['submit-btn']}>
        محاسبه
      </Button>
    </form>
  );
};

export default BlackScholesForm;
