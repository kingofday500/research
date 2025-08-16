import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/shared/cells/negative-positive.module.scss';
import { CSSProperties } from 'react';

interface INegativePositiveProgress {
  height?: number;
  positive: {
    value: number;
    max: number;
  };
  negative: {
    value: number;
    max: number;
  };
}
const NegativePositiveProgressCell = (props: INegativePositiveProgress) => {
  if (props.negative.max === 0 && props.positive.max === 0)
    return <span>0</span>;
  return (
    <div
      className={styles.negativePositiveProgress}
      style={
        {
          '--negativePositiveProgresessHeigth': `${props.height ?? 10}px`,
        } as CSSProperties
      }
    >
      <ManageNumber
        type='number'
        value={props.positive.value}
      />
      <div className={styles.progresses}>
        <progress
          max={props.positive.max}
          className={styles.positive}
          value={props.positive.value}
        />
        <progress
          max={props.negative.max}
          className={styles.negative}
          value={props.negative.value}
        />
      </div>
      <ManageNumber
        type='number'
        value={props.negative.value}
       
      />
    </div>
  );
};
export default NegativePositiveProgressCell;
