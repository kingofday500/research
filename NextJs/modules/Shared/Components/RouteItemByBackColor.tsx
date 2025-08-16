import Link from 'next/link';
import styles from 'public/styles/app/shared/route-item.module.scss';
import { Card } from 'react-kod';

const RouteItemByBackColor = ({
  data,
  clickAfterChangeRoute,
  byCard,
  wrapperClassName = '',
}: {
  data: {
    name: string;
    icon: JSX.Element;
    color: string;
    href: string;
  };
  clickAfterChangeRoute?: () => void;
  byCard?: boolean;
  wrapperClassName?: string;
}) => {
  const ByCard = byCard ? Card : 'div';
  return (
    <Link
      href={data.href}
      className={`${styles.link} ${wrapperClassName}`}
      onClick={clickAfterChangeRoute}
    >
      <ByCard
        className={`${styles.wrapper} ${styles.route_card}`}
      >
        <div
          className={styles.box_icon}
          style={{ backgroundColor: data.color }}
        >
          {data.icon}
        </div>
        <span className={styles.label}>{data.name}</span>
      </ByCard>
    </Link>
  );
};

export default RouteItemByBackColor;
