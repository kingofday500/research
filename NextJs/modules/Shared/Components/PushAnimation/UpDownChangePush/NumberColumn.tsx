import styles from 'public/styles/app/shared/push-animation.module.scss';

interface NumberColumnProps {
  digit: string;
}

const NumberColumn = ({ digit }: NumberColumnProps) => {
  return (
    <div className={styles['digit-column-container']}>
      <div
        className={styles['digit-column']}
        style={{
          transform: ` translate3d(0px, ${Number(digit) * 10}%, 0px)`,
        }}
      >
        <div key={9} data-index={9} className={styles['ticker-digit']}>
          9
        </div>
        {[8, 7, 6, 5, 4, 3, 2, 1, 0].map((num) => (
          <div key={num} data-index={num} className={styles['ticker-digit']}>
            {num}
          </div>
        ))}
      </div>
      <span className={styles['number-placeholder']}>0</span>
    </div>
  );
};

export default NumberColumn;
