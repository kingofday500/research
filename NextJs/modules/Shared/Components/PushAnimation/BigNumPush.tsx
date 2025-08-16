import { useCallback, useEffect, useRef, useState } from 'react';
// Other
import styles from 'public/styles/app/shared/push-animation.module.scss';

// Modules
import { Tooltip } from 'react-kod';
import CharacterColumn from './CharacterColumn';
import NumberColumn from './NumberColumn';
// type
import { formatNumber, mergeClass } from 'helpers/utils/string';
import { OptionsPushAnimation } from '../../Models';

type AnimatedCounterProps = {
  value: number | null | undefined;
  className?: string;
  options?: OptionsPushAnimation & { directionTooltip?: 'top' | 'bottom' };
};

const BigNumPush = ({
  value = null,
  className = '',
  options,
  ...rest
}: AnimatedCounterProps) => {
  if (typeof value === 'undefined' || value === null) return <span>-</span>;

  ///same
  const [statusClass, setStatusClass] = useState<boolean | null>(null);
  const [mainValue, setMainValue] = useState(
    options?.compareWithZero ? 0 : value
  );
  const [isIncreasing, setIncreasing] = useState<boolean>(false);
  const changeCount = useRef<number>(0);
  const {
    hasShadowOnChange = true,
    dot = '/',
    separator = ',',
    prefix,
    suffix,
    prefixTooltip,
    disableColor = true,
  } = options || {};
  const isChanged = changeCount.current === 2;

  ///same
  const formatForDisplay = useCallback((number: string) => {
    return number ? number.toString().trim().replace(/\s+/g, '').split('') : [];
  }, []);
  const isCharacter = useCallback(
    (digit: string) => {
      const charactersToCheck = [
        dot,
        separator,
        prefix,
        '-',
        '+',
        suffix,
        'T',
        'B',
        'M',
        'K',
      ];
      return charactersToCheck.includes(digit);
    },
    [options]
  );
  const coverNegativeAndPositiveColor = (digit?: string) => {
    return isChanged ? digit == '-' || digit == '+' : false;
  };

  const currentValue = formatForDisplay(
    formatNumber(value, { ...options, prefix: '' })
  );
  useEffect(() => {
    if (changeCount.current <= 1) {
      changeCount.current++;
    }
    setIncreasing(value > mainValue);

    setMainValue(options?.compareWithZero ? 0 : value);
    setStatusClass(true);
    setTimeout(() => {
      setStatusClass(false);
    }, 500);
  }, [value]);
  return (
    <Tooltip
      direction={options?.directionTooltip}
      title={formatNumber(value, {
        ...options,
        prefix: prefixTooltip ? prefixTooltip : (options?.prefix ?? ''),
        lang: 'fa',
        // suffix: options?.prefix ?? t("baseCurrency"),
      })?.toString()}
      className={className}
    >
      {options?.prefix && (
        <span
          className={mergeClass(styles.prefix, [
            isChanged,
            isIncreasing ? 'green' : 'red',
          ])}
        >
          {options?.prefix}
        </span>
      )}
      <div
        {...rest}
        data-valuenow={value}
        data-testid="wrapper-push"
        className={`${styles['wrapper-push']} ${styles['ticker-view']} ${
          hasShadowOnChange && isChanged && statusClass
            ? isIncreasing
              ? styles['animation-increasing']
              : styles['animation-decreasing']
            : ''
        }`}
      >
        {currentValue.map((digit, index) => {
          return (
            <div
              key={index}
              className={`${
                currentValue.length - 1 === index && isCharacter(digit)
                  ? styles['margin_lastItem']
                  : ''
              } ${
                isChanged ||
                (coverNegativeAndPositiveColor(digit) && disableColor)
                  ? isIncreasing
                    ? styles['push-green']
                    : styles['push-red']
                  : ''
              }
                  `}
            >
              {isCharacter(digit) ? (
                <CharacterColumn className={styles['character']}>
                  {digit}
                </CharacterColumn>
              ) : (
                <NumberColumn digit={digit} />
              )}
            </div>
          );
        })}
      </div>
      {options?.suffix && (
        <span
          className={mergeClass(styles.suffix, [
            isChanged,
            isIncreasing ? 'green' : 'red',
          ])}
        >
          {options?.suffix}
        </span>
      )}
    </Tooltip>
  );
};

export default BigNumPush;
