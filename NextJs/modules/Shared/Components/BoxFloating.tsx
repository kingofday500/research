import { MouseEvent, ReactNode } from 'react';
import useIntersectionObserver from '../Hooks/useIntersectionObserver';
import styles from '/public/styles/app/shared/box-floating.module.scss';

type Props = {
  id?: string;
  className?: string;
  children: ReactNode;
  duration?: number;
  top?: number | string;
  left?: number | string;
  bottom?: number | string;
  right?: number | string;
  isTransparent?: boolean;
  zIndex?: number;
  fixedAnimation?: boolean;
  isChangePosition?: boolean;
  onMouseEnter?: (e: MouseEvent) => void;
  onMouseLeave?: (e: MouseEvent) => void;
  [key: string]: any;
};

const BoxFloating = ({
  id,
  className,
  children,
  isTransparent,
  isChangePosition,
  duration = 18,
  top,
  bottom,
  right,
  left,
  zIndex,
  fixedAnimation,
  onMouseLeave,
  onMouseEnter,
  ...rest
}: Props) => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      visibilityPercentage: 0.1,
    },
  });

  const classNames = [
    className,
    styles.box_floating,
    !isIntersecting && styles.fixed_animation,
    fixedAnimation && styles.fixed_animation,
    isTransparent && styles.box_transparent,
    isChangePosition && styles.box_opacity_class,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      {...rest}
      ref={ref}
      id={id ?? ''}
      className={classNames}
      style={
        {
          '--duration': `${duration}s`,
          top,
          left,
          bottom,
          right,
          zIndex,
        } as React.CSSProperties
      }
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  );
};

export default BoxFloating;
