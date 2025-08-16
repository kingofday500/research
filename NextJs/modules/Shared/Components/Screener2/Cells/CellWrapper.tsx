import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/screener/cells/cell-wrapper.module.scss';
import { ReactNode } from 'react';
interface ICellWrapper {
  dir?: 'rtl' | 'ltr';
  alignment?: 'center' | 'right' | 'left';
  className?: string;
  children: ReactNode;
  [key: string]: any;
}
const CellWrapper = ({
  dir,
  alignment,
  className,
  children,
  ...rest
}: ICellWrapper) => {
  return (
    <div
      className={mergeClass(styles.cellWrapper, alignment, className)}
      {...rest}
    >
      {children}
    </div>
  );
};

export default CellWrapper;
