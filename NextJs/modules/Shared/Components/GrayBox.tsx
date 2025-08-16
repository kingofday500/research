import styles from 'public/styles/app/shared/gray-box.module.scss';
import { ReactNode } from 'react';

interface IChildrenProps {
  children: ReactNode;
}

const GrayBox: React.FC<IChildrenProps> = ({ children }) => (
  <div className={styles['box']}>{children}</div>
);
export default GrayBox;
