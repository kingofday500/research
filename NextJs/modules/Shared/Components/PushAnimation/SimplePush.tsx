import { useCallback, useEffect, useRef, useState } from 'react';
// Other
import styles from 'public/styles/app/shared/push-animation.module.scss';

// Modules
import CharacterColumn from './CharacterColumn';

// type
import { thousondSeparator } from 'helpers/utils/string';
import { OptionsPushAnimation } from '../../Models';
import ChevronDownIcon from '../Icons/ChevronDownIcon';
import ChevronUpIcon from '../Icons/ChevronUpIcon';
import NumberColumn from './NumberColumn';

type AnimatedCounterProps = {
  value: number | null | undefined;
  className?: string;
  options?: OptionsPushAnimation & { loadWithColor?: boolean };
  [key: string]: any;
};

const SecondaryPush = ({
  value = null,
  className = '',
  options,
  ...rest
}: AnimatedCounterProps) => {
  if (typeof value === 'undefined' || value === null) return <span>-</span>;
  const [statusClass, setStatusClass] = useState<boolean | null>(null);
  const [mainValue, setMainValue] = useState(0);
  const [isIncreasing, setIncreasing] = useState<boolean>(false);
  const [changedIndex, setChangedIndex] = useState<number>(0);
  const changeCount = useRef<number>(0);
  const {
    loadWithColor = false,
    disableColor = false,
    hasShadowOnChange = true,
    dot = '/',
    separator = ',',
    prefix,
    suffix,
    iconSize,
  } = options || {};
  const isChanged = changeCount.current === 2;

  const formatForDisplay = useCallback((number: string) => {
    return number ? number.toString().trim().replace(/\s+/g, '').split('') : [];
  }, []);
  const isCharacter = useCallback(
    (digit: string) => {
      const charactersToCheck = [dot, separator, prefix, '-', '+', suffix];
      return charactersToCheck.includes(digit);
    },
    [options]
  );
  const coverNegativeAndPositiveColor = (digit?: string) => {
    return isChanged ? digit == '-' || digit == '+' : false;
  };

  const currentValue = formatForDisplay(
    thousondSeparator(value, { ...options, prefix: '', suffix: '' })
  );

  useEffect(() => {
    if (changeCount.current <= 1) {
      changeCount.current++;
    }
    setIncreasing(value > mainValue);

    const prevValue = formatForDisplay(
      thousondSeparator(mainValue, { ...options, prefix: '', suffix: '' })
    );
    let lengthCurrent = currentValue.length;
    let lengthPrev = prevValue.length;
    let isEqualedLength = lengthCurrent === lengthPrev;
    const c: number[] = currentValue.map((number: string, index: number) =>
      number === prevValue[index]
        ? Math.max(currentValue.length, prevValue.length)
        : index
    );

    setChangedIndex(isEqualedLength ? Math.min(...c) : 0);
    setMainValue(options?.compareWithZero ? 0 : value);
    setStatusClass(true);
    setTimeout(() => {
      setStatusClass(false);

    }, 500);
  }, [value]);



  return (
    <div
      data-valuenow={value}
      data-testid="wrapper-push"
      className={`wrapper-push  ${styles['wrapper-push']} ${styles['ticker-view']
        }   ${hasShadowOnChange && isChanged && statusClass
          ? isIncreasing
            ? styles['animation-increasing']
            : styles['animation-decreasing']
          : ''
        } ${className}`}
      {...rest}
    >
      {options?.prefix && (
        <span
          className={`${Number(thousondSeparator(value)) !== 0 && !disableColor && loadWithColor
              ? isIncreasing
                ? 'green'
                : 'red'
              : ''
            } ${prefix === '(' ? '' : styles.prefix}`}
        >
          {options?.prefix}
        </span>
      )}
      {options?.hasChevronIcon ? (
        isIncreasing ? (
          <ChevronUpIcon
            color={!disableColor && loadWithColor ? 'green' : '#323E54'}
            size={iconSize ?? 15}
          />
        ) : (
          <ChevronDownIcon
            color={!disableColor && loadWithColor ? 'red' : '#323E54'}
            size={iconSize ?? 15}
          />
        )
      ) : null}
      {currentValue.map((digit, index) => {
        return (
          <div
            key={index}
            className={
              (!disableColor && loadWithColor && index >= changedIndex) ||
                (coverNegativeAndPositiveColor(digit) && !disableColor)
                ? isIncreasing
                  ? styles['push-green']
                  : styles['push-red']
                : ''
            }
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
      {options?.suffix && (
        <span
          className={
            Number(thousondSeparator(value)) !== 0 && !disableColor && loadWithColor
              ? isIncreasing
                ? 'green'
                : 'red'
              : ''
          }
        >
          {options?.suffix}
        </span>
      )}
    </div>
  );
};

export default SecondaryPush;
