import { thousondSeparator } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/cells/up-down-arrow.module.scss';
const UpDownArrow = ({
  value,
  ...rest
}: {
  value: any;
  [key: string]: any;
}) => {
  return (
    <span className={styles.upDownArrow} {...rest}>
      <span dir="ltr">
        {(() => {
          if (value == null) return '-';
          else if (value === 0) return '0';
          else
            return (
              <>
                {value > 0 ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.5 5.5L6 3L3.5 5.5"
                      stroke={'var(--green)'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.5 9L6 6.5L3.5 9"
                      stroke={'var(--green)'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 6.5L6.5 9L9 6.5"
                      stroke={'var(--red)'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 3L6.5 5.5L9 3"
                      stroke={'var(--red)'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                <span>{thousondSeparator(value, { suffix: ' %' })}</span>
              </>
            );
        })()}
      </span>
    </span>
  );
};
export default UpDownArrow;
