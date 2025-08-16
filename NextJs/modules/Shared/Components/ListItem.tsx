import { ReactNode } from 'react';
import styles from 'public/styles/app/shared/list-item.module.scss';
import { mergeClass } from 'helpers/utils/string';
interface ListItemProps<T> {
  className?: string;
  itemClassName?: (item: T, idx: number) => string;
  data?: (T | ReactNode)[];
  renderItem?: (item: T, idx: number) => React.ReactNode;
}

const ListItem = <T,>({
  className,
  itemClassName,
  data,
  renderItem,
}: ListItemProps<T>) => {
  return (
    <ul className={mergeClass(className, styles.list)}>
      {data?.map((item, idx) => (
        <li
          key={idx}
          className={mergeClass(itemClassName?.(item as T, idx),styles.items)}
        >
          {renderItem ? renderItem(item as T, idx) : (item as ReactNode)}
        </li>
      ))}
    </ul>
  );
};

export default ListItem;
