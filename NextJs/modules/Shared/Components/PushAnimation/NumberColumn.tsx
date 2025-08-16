import styles from 'public/styles/app/shared/push-animation.module.scss';
import { useRef } from 'react';

interface NumberColumnProps {
  digit: string;
}

const NumberColumn = ({ digit }: NumberColumnProps) => {
  if (digit === ' ') return null;
  const columnContainer = useRef<HTMLDivElement>(null);

  return (
    <div className={styles['digit-column-container']} ref={columnContainer}>
      <div className={styles['digit-column']}>{digit}</div>
      <span className={styles['number-placeholder']}>0</span>
    </div>
  );
};

export default NumberColumn;
