import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/text-ellipsis.module.scss';

export type TTextEllipsis = {
  children: string;
  lineClamp?: number;
  as?: keyof JSX.IntrinsicElements;
  dir?: 'rtl' | 'ltr';
  className?: string;
  color?: string;
  [key: string]: any;
};
const TextEllipsis = ({
  children,
  lineClamp = 1,
  as = 'div',
  dir = 'rtl',
  className,
  color,
  ...rest
}: TTextEllipsis) => {
  const Wrapper = as;
  return (
    <Wrapper
      className={mergeClass(className, styles.multilineEllipsis)}
      data-testid="text-ellipsis"
      style={{ WebkitLineClamp: lineClamp, direction: dir, color: color }}
      {...rest}
    >
      {children}
    </Wrapper>
  );
};

export default TextEllipsis;
