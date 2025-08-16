import { ReactNode } from 'react';
import styles from 'public/styles/app/shared/color-tag.module.scss';
const ColorTag = ({
  children,
  color,
}: {
  children: ReactNode;
  color: 'green' | 'purple';
}) => {
  return (
    <div className={`${styles['color-tag']} ${styles[color]}`}>{children}</div>
  );
};

export default ColorTag;
