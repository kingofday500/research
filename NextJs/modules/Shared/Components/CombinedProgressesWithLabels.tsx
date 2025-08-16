import { mergeClass } from 'helpers/utils/string';
import CombinedProgressBars from 'modules/Shared/Components/CombinedProgressBar';
import styles from 'public/styles/app/shared/combined-progresses-with-labels.module.scss';
import { ReactNode } from 'react';
export interface IProgressItemWithLabel {
  className?: string;
  percent: number;
  text: string | ReactNode;
  color: string;
  exteraLabel?: ReactNode;
}

const ProgressBarsWithLabels = ({
  items,
  height = 10,
  spaceBetweenLabels = false,
  columnReverse,
  textCenter,
}: {
  columnReverse?: boolean;
  height?: number;
  items: IProgressItemWithLabel[];
  spaceBetweenLabels?: boolean;
  textCenter?: boolean
}) => {
  return (
    <div
      className={mergeClass(styles['progress-bar'], [
        Boolean(columnReverse),
        styles.columnReverse,
      ])}
      data-testid="progress-bar"
    >
      <ul className={styles['texts']}>
        {items.map((x, idx) =>
          <div
            className={mergeClass([
              Boolean(x.exteraLabel),
              styles.labelWrapper,
            ])}
            style={{
              color: x.color,
              width: !spaceBetweenLabels
                ? x.percent < 4
                  ? 'auto'
                  : `${x.percent}%`
                : 'unset',
              margin: `0 ${x.percent < 4 ? '5px' : ''}`,
            }}
            key={idx}
          >
            {x.exteraLabel && (
              <li className={styles.exteraLabelText}>{x.exteraLabel}</li>
            )}
            <li
              data-testid="progress-item"
              style={{
                textAlign: textCenter ? "center" : undefined,
              }}
              key={idx}
            >
              {x.text === '0' ? '' : x.text}
            </li>
          </div>
        )}
      </ul>
      <CombinedProgressBars
        height={height}
        items={items.map(({ text, exteraLabel, ...rest }) => rest)}
      />
    </div>
  );
};

export default ProgressBarsWithLabels;
