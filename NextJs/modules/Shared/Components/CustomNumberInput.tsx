import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/custom-number-input.module.scss';
import { ChangeEvent, useEffect, useState } from 'react';
import { Input } from 'react-kod';

interface CustomNumberInputProps {
  onChange: (v: string) => void;
  value?: string;
  className?: string;
  [key: string]: any;
}

const CustomNumberInput = ({
  onChange,
  value,
  className,
  ...props
}: CustomNumberInputProps) => {
  const [displayValue, setDisplayValue] = useState<string>(value ?? '');

  const formatNumber = (val: string) => {
    if (!val) return '';

    const hasPlus = val.startsWith('+');
    const hasMinus = val.startsWith('-');
    const sign = hasPlus ? '+' : hasMinus ? '-' : '';

    const cleaned = val.replace(/,/g, '').replace(/^[-+]/, '');
    const [intPart, decimalPart] = cleaned.split('.');

    const formattedInt = Number(intPart || '0').toLocaleString('en-US');
    return decimalPart !== undefined
      ? `${sign}${formattedInt}.${decimalPart}`
      : `${sign}${formattedInt}`;
  };

  const parseNumber = (val: string) => val.replace(/,/g, '');

  // regex
  const incompleteValue = /^[-+]?\.?$/;
  const validValue = /^[-+]?\d*\.?\d*$/;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;

    // Allow incomplete values
    if (incompleteValue.test(rawValue)) {
      setDisplayValue(rawValue);
      onChange('');
      return;
    }

    // Allow valid numeric inputs
    if (!validValue.test(rawValue.replace(/,/g, ''))) return;

    const formatted = formatNumber(rawValue);
    setDisplayValue(formatted);
    onChange(parseNumber(rawValue));
  };

  useEffect(() => {
    if (value !== undefined && value !== '') {
      const cleaned = parseNumber(value);
      const formatted = formatNumber(cleaned);
      setDisplayValue(formatted);
    } else {
      setDisplayValue('');
    }
  }, [value]);

  return (
    <Input
      className={mergeClass(styles.customInputNumber, className ?? '')}
      value={displayValue}
      onChange={handleChange}
      inputMode="decimal"
      {...props}
    />
  );
};

export default CustomNumberInput;
