import validationDescription from 'config/api/realData/validation.json';
import {
  checkExpireDate,
  convertDateTimeToFaDate,
  convertFaDateToDateTime,
} from 'helpers/utils/date';
import styles from 'public/styles/app/shared/date-range.module.scss';
import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import CustomDatePicker from './CustomDatePicker';

import { useToast } from 'react-kod';
import { mergeClass } from 'helpers/utils/string';
interface DateRangeProps {
  min?: Date | null;
  max?: Date | null;
  defaultMin?: Date | null;
  defaultMax?: Date | null;
  values: [Date | null, Date | null];
  onChange: (dates: [Date | null, Date | null]) => void;
  removable?: boolean;
  disableMaxDateBeToday?: boolean;
  disabled?: boolean | [boolean, boolean];
  id?: string;
  className?: string;
  showDatePickerSiebar?: boolean;
  isInModal?: boolean;
}
const DateRange = ({
  values,
  onChange,
  removable,
  min,
  max,
  disabled,
  disableMaxDateBeToday,
  className,
  id,
  showDatePickerSiebar,
  isInModal,
}: DateRangeProps) => {
  const parnetRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const [hasError, toggleError] = useState<boolean>(false);
  const toast = useToast();
  const showWarning = (message: string, duration: number = 3000) => {
    toast.warning({ message, duration });
  };

  const onInputChange = (name: string, value: string) => {
    let newValues: [Date | null, Date | null] = [null, null];
    const dt = convertFaDateToDateTime(value, name === 'from' ? false : true);
    if (name === 'from') newValues = [dt, values[1]];
    else newValues = [values[0], dt];
    if (
      !disableMaxDateBeToday &&
      (isDateGreaterThanToday(newValues[0]) ||
        isDateGreaterThanToday(newValues[1]))
    ) {
      showWarning(warningMessages.moreThanToday);
      return;
    }

    if (isStartGreaterThanEnd(newValues[0], newValues[1])) {
      showWarning(
        name === 'from'
          ? warningMessages.startGreaterThanEnd
          : warningMessages.endLessThanStart
      );
      return;
    }
    if (name === 'from') {
      if (
        newValues[0] !== null &&
        !!min &&
        normalizeDate(newValues[0]) < normalizeDate(min)
      ) {
        showWarning(warningMessages.minDateExceeded(min), 8000);
        return;
      }
    } else {
      if (
        newValues[1] !== null &&
        !!max &&
        normalizeDate(newValues[1]) > normalizeDate(max)
      ) {
        showWarning(warningMessages.maxDateExceeded(max), 8000);
        return;
      }
    }

    toggleError(false);
    onChange(newValues);
  };
  const onRemoveHandler = (name: string) => {
    if (name === 'from') onChange([null, values[1]]);
    else onChange([values[0], null]);
  };
  return (
    <div
      className={mergeClass(styles['date-range'], className)}
      id={id}
      data-testid="dateRange"
      ref={parnetRef}
    >
      <div className={styles['input-group']}>
        <span className="lbl">{t('from')}</span>
        <CustomDatePicker
          popupParentRef={isInModal ? parnetRef : undefined}
          value={convertDateTimeToFaDate(
            values[0] ? new Date(values[0]) : null
          )}
          onChange={(v) => onInputChange('from', v)}
          hasError={hasError}
          onRemove={removable ? () => onRemoveHandler('from') : undefined}
          showSidebar={showDatePickerSiebar}
          disabled={
            disabled
              ? Array.isArray(disabled)
                ? disabled[0]
                : disabled
              : false
          }
        />
      </div>
      <div className={styles['input-group']}>
        <span className="lbl till">{t('till')}</span>
        <CustomDatePicker
          popupParentRef={isInModal ? parnetRef : undefined}
          value={convertDateTimeToFaDate(values[1] ?? null)}
          onChange={(v) => onInputChange('to', v)}
          hasError={hasError}
          onRemove={removable ? () => onRemoveHandler('to') : undefined}
          disabled={
            disabled
              ? Array.isArray(disabled)
                ? disabled[1]
                : disabled
              : false
          }
        />
      </div>
    </div>
  );
};
export default DateRange;
const isDateGreaterThanToday = (date: Date | null) => {
  return date !== null && checkExpireDate(date);
};

const isStartGreaterThanEnd = (start: Date | null, end: Date | null) => {
  return (
    start !== null &&
    end !== null &&
    new Date(start).getTime() > new Date(end).getTime()
  );
};
const warningMessages = {
  moreThanToday: validationDescription.date.moreThanToday,
  startGreaterThanEnd:
    validationDescription.date.theStartTimeCannotBeGreaterThanTheEndTime,
  endLessThanStart:
    validationDescription.date.theEndTimeCannotBeLessThanTheStartTime,
  minDateExceeded: (min: Date) =>
    `${validationDescription.date.basedOnTheExistingNatureItCannotBeLess} ${convertDateTimeToFaDate(min)}`,
  maxDateExceeded: (max: Date) =>
    `${validationDescription.date.basedOnTheExistingNatureItCannotBeMore} ${convertDateTimeToFaDate(max)}`,
};
function normalizeDate(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
