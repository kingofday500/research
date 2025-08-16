import styles from 'public/styles/app/fund/landing/funds-overview.module.scss';
import { ReactNode } from 'react';

const OverFlowCard = ({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) => {
  return (
    <div className={styles.overflow_card}>
      <h4>{title}</h4>
      <div className="w-100">{children}</div>
    </div>
  );
};

export default OverFlowCard;
