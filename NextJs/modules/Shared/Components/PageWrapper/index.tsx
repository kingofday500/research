import sharedContext from 'modules/Shared/Context';
import { CSSProperties, ReactNode, useContext } from 'react';
import { mergeClass } from 'helpers/utils/string';

const PageWrapper = ({
  children,
  id,
  className,
  style,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  disableLoader?: boolean;
  style?: CSSProperties;
}) => {
  return (
    <main
      id={id}
      className={mergeClass(
        'page-wrapper',
        className
      )}
      style={style}
    >
      {children}
    </main>
  );
};
export default PageWrapper;
