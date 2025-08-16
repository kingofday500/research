import styles from 'public/styles/app/shared/locked-status.module.scss';
import LockIcon from './Icons/LockIcon';

const LockedStatus = ({ isLock }: { isLock: boolean | undefined }) => {
  const opacity = 0.15;
  const rgbaColor =
    '#F23645' +
    Math.floor(opacity * 255)
      .toString(16)
      .padStart(2, '0');
  return (
    isLock && (
      <span
        className={styles.locked_status}
        style={{ backgroundColor: rgbaColor }}
      >
        <LockIcon size={12} color="var(--red)" />
      </span>
    )
  );
};

export default LockedStatus;
