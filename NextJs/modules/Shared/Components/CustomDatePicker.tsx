import styles from 'public/styles/app/shared/custom-date-picker.module.scss';
import { useCallback, useRef } from 'react';
import { AnPicker } from 'react-anpicker/dist/cjs/components';
import { useTranslation } from 'react-i18next';
import { Button, Input } from 'react-kod';
import CalendarIcon from './Icons/CalendarIcon';
import CloseIcon from './Icons/ClosedIcon';
interface CustomDatePickerProps {
  onChange: (date: string) => void;
  value: string;
  label?: string;
  ariaLabel?: string;
  onRemove?: () => void;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
  showSidebar?: boolean;
  className?: string;
  popupParentRef?: React.RefObject<HTMLElement>;
  popupVPosition?: 'top' | 'bottom';
}
const CustomDatePicker = ({
  label,
  value,
  ariaLabel,
  onRemove,
  hasError = false,
  onChange,
  disabled,
  placeholder,
  popupParentRef,
  showSidebar,
  popupVPosition,
}: CustomDatePickerProps) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLInputElement>();
  const handleFocus = () => ref.current?.focus();
  const InputControl = useCallback(
    (props: any) => (
      <Input
        className={styles.inputWrapper}
        placeholder={placeholder}
        layout="inline"
        hasError={hasError}
        aria-label={ariaLabel}
        ref={ref}
        suffix={
          onRemove && value ? (
            <Button
              variant="link"
              onClick={() => onRemove()}
              ariaLabel={t('remove')}
            >
              <CloseIcon size={16} />{' '}
            </Button>
          ) : (
            <Button
              disabled={disabled}
              variant="link"
              onClick={handleFocus}
              ariaLabel={t('calendar')}
            >
              <CalendarIcon />
            </Button>
          )
        }
        disabled={disabled}
        label={label}
        {...props}
      />
    ),
    []
  );

  return (
    <AnPicker
      className={styles.anpicker}
      popupParentRef={popupParentRef}
      inputControl={InputControl}
      onChange={onChange}
      value={value ?? ''}
      popupVPosition={popupVPosition}
      showSidebar={showSidebar}
    />
  );
};
export default CustomDatePicker;
