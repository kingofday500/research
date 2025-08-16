import { thousondSeparator } from 'helpers/utils/string';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/push-animation.module.scss';
import { useCallback, useEffect, useState } from 'react';
import { OptionsPushAnimation } from '../../../Models';
import CharacterColumn from '../CharacterColumn';
import NumberColumn from './NumberColumn';
type UpDownChangeProps = {
  value: number | null | undefined;
  className?: string;
  options?: OptionsPushAnimation;
  id?: string;
  [key: string]: any;
};

const UpDownChangePush = ({
  value = 0,
  className = '',
  options,
  id,
  ...rest
}: UpDownChangeProps) => {
  if (typeof value === 'undefined' || value === null) return <span>-</span>;
  const router = useRouter();
  const [mainValue, setMainValue] = useState(value);
  const [isIncreasing, setIncreasing] = useState<boolean>(false);
  const [statusClass, setStatusClass] = useState<boolean | null>(null);
  const [changedIndex, setChangedIndex] = useState<number>(0);
  const [changeCount, setChangeCount] = useState<number>(0);
  const {
    disableColor = false,
    hasShadowOnChange = true,
    dot = '/',
    separator = ',',
    prefix,
    suffix,
  } = options || {};
  const isChanged = changeCount == 2;

  const formatForDisplay = useCallback((number: string) => {
    return number ? number.toString().trim().replace(/\s+/g, '').split('') : [];
  }, []);

  const isCharacter = useCallback(
    (digit: string) => {
      const charactersToCheck = [dot, separator, '+', '-', prefix, suffix];
      return charactersToCheck.includes(digit);
    },
    [options]
  );

  const currentValue = formatForDisplay(
    thousondSeparator(value, {
      ...options,
      suffix: undefined,
      prefix: undefined,
    })
  );

  useEffect(() => {
    if (changeCount <= 1) {
      setChangeCount((prev) => ++prev);
    }
    setIncreasing(value > mainValue);

    const prevValue = formatForDisplay(
      thousondSeparator(mainValue, {
        ...options,
        suffix: undefined,
        prefix: undefined,
      })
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

  useEffect(() => {
    router.events.on('routeChangeStart', () => setChangeCount(0));
  }, []);

  return (
    <div
      data-valuenow={value}
      data-testid="wrapper-push"
      className={`${styles['upDownChange-push']} ${styles['ticker-view']} ${
        hasShadowOnChange && isChanged && statusClass
          ? isIncreasing
            ? styles['increasing']
            : styles['decreasing']
          : ''
      } ${className}`}
      {...rest}
    >
      {options?.prefix && (
        <span
          className={
            styles.prefix}
        >
          {options?.prefix}
        </span>
      )}
      {currentValue.map((digit, index) => (
        <div
          key={index}
          className={
            !disableColor && isChanged && index >= changedIndex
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
            <NumberColumn digit={digit} key={id} />
          )}
        </div>
      ))}
      {options?.suffix}
    </div>
  );
};

export default UpDownChangePush;
