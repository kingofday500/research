import { mergeClass } from 'helpers/utils/string';
import styles from 'public/styles/app/shared/title.module.scss';
import { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';

const Title = ({
  children,
  as = 'h3',
  className,
  size = 'large',
  mobileSize,
  style,
}: {
  children: string;
  className?: string;
  size?:
    | 'x-extra-large'
    | 'extra-large'
    | 'medium'
    | 'large'
    | 'small'
    | number;
  mobileSize?: 'x-extra-large' | 'extra-large' | 'medium' | 'large' | 'small';
  as?: keyof JSX.IntrinsicElements;
  style?: CSSProperties;
}) => {
  const { t } = useTranslation();
  const Element = as;
  return (
    <Element
      className={mergeClass(
        styles.title,
        className,
        [typeof size !== 'number', styles[size]],
        [!!mobileSize, styles[`mobile-${mobileSize}`]]
      )}
      style={{
        fontSize: typeof size === 'number' ? size : undefined,
        ...style,
      }}
    >
      {t(`${children}`)}
    </Element>
  );
};

export default Title;
