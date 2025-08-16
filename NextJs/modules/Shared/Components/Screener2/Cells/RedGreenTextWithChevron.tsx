import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/cells/red-green-text-chevron.module.scss';
import { CSSProperties } from 'react';
interface IRedGreenTextWithCheronProps {
  text?: string;
  colorType?: string;
  style?: CSSProperties;
  className?: string;
  [key: string]: unknown;
}
const RedGreenTextWithCheron = ({
  text,
  colorType,
  style,
  className,
  ...rest
}: IRedGreenTextWithCheronProps) => {
  let icon = null;
  let color = 'var(--text)';
  switch (colorType) {
    case 'red':
      color = 'var(--red2Hover)';
      icon = (
        <svg
          width="12"
          height="9"
          viewBox="0 0 12 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.5 2.43994L6 6.5606L10.5 2.43994"
            stroke="var(--red2Hover)"
            stroke-width="3.00601"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );

      break;
    case 'green':
      color = 'var(--green)';
      icon = (
        <svg
          width="12"
          height="9"
          viewBox="0 0 12 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.5 6.5606L6 2.43994L1.5 6.5606"
            stroke="var(--green)"
            strokeWidth="3.00601"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
      break;
    case 'gray':
      color = 'var(--icon)';
      icon = (
        <svg
          width="14"
          height="3"
          viewBox="0 0 14 3"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.75 1.5H12.25"
            stroke="var(--icon)"
            strokeWidth="3.00601"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

      break;
  }
  return (
    <div
      className={mergeClass(styles.redGreenTextWithChevron, className)}
      style={{ color, ...style }}
      {...rest}
    >
      {icon}
      <strong>{text??"-"}</strong>
    </div>
  );
};
export default RedGreenTextWithCheron;
