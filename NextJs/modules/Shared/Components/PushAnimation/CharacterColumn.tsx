import styles from 'public/styles/app/shared/push-animation.module.scss';
import { ReactNode } from 'react';

interface CharacterColumnProps {
  children: ReactNode;
  className?: string;
}

const CharacterColumn = ({ children, className }: CharacterColumnProps) => {
  return (
    <div className={`${styles['ticker-column-container']} ${className}`}>
      <span className={styles['ticker-column-charset']}>{children}</span>
    </div>
  );
};

export default CharacterColumn;
