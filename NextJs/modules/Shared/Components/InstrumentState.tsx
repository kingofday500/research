import styles from 'public/styles/app/shared/instrument-state.module.scss';
import { TStatus } from '../Models';
import LockIcon from './Icons/LockIcon';
const InstrumentState = ({
  data,
  className
}: {
  data: TStatus | undefined;
  className?: string;
}) => {
  // Red Or Green color
  const color = data?.color?.toLowerCase() === 'red' ? '#F23645' : '#00a97f';
  const opacity = 0.15;
  const rgbaColor =
    color +
    Math.floor(opacity * 255)
      .toString(16)
      .padStart(2, '0');
  const rgbaNotification =
    color +
    Math.floor(0.3 * 255)
      .toString(16)
      .padStart(2, '0');
  return (
    <>
      {data ? (
        <span
          className={styles['instrument-state']}
          data-e2e-id="status"
          style={{
            backgroundColor: rgbaColor,
            paddingTop: className && className === 'only-desktop' ? '10px' : 0,
            paddingBottom:
              className && className === 'only-desktop' ? '10px' : 0,
            height: '30px',
          }}
        >
          {data.isOkToTrade ? (
            <span
              className={styles['svg']}
              style={{
                backgroundColor: `var(--${data?.color.toLowerCase()})`,
                boxShadow: ` 0 0 0px 4px ${rgbaNotification}`,
              }}
            />
          ) : (
            !data.isOkToTrade && <LockIcon color="var(--red)" />
          )}
          <span className={className??""} style={{ color: color }}>{data.title}</span>
        </span>
      ) : (
        ''
      )}
    </>
  );
};

export default InstrumentState;
