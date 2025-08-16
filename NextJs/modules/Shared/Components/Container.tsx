import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/container.module.scss';
import { ElementType, forwardRef, ReactNode } from 'react';
interface IContainerProps<T extends ElementType> {
  id?: string;
  children: ReactNode;
  className?: string;
  as?: T;
}
const Container = <T extends ElementType = 'div'>(
  { as, id, className, children, ...rest }: IContainerProps<T>,
  ref: React.Ref<any>
) => {
  const Component = as || 'div';
  return (
    <Component
      ref={ref}
      id={id}
      className={mergeClass(styles.container, className)}
      {...rest}
    >
      {children}
    </Component>
  );
};
const ForwardedContainer = forwardRef(Container) as <
  T extends ElementType = 'div',
>(
  props: IContainerProps<T> & { ref?: React.Ref<any> }
) => JSX.Element;
export default ForwardedContainer;
