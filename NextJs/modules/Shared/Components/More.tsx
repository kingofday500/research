import styles from 'public/styles/app/shared/more.module.scss';
import {
  HTMLAttributeAnchorTarget,
  MouseEvent,
  ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';
import { UrlObject } from 'url';
import CustomLink from './CustomLink';
import ChevronLeftIcon from './Icons/ChevronLeftIcon';
import { mergeClass } from 'helpers/utils/string';


const More = ({
  href,
  children,
  target = '_self',
  onClick,
  className,
  iconSize = 16,
}: {
  children?: ReactNode;
  href?: string | UrlObject;
  target?: HTMLAttributeAnchorTarget;
  className?: string;
  iconSize?: number;
  iconColor?: string;
  onClick?: (e: MouseEvent) => void;
}) => {
  const { t } = useTranslation();
  return (
    <>
      {onClick ? (
        <span onClick={onClick} className={mergeClass(styles.more, className)}>
          {children ?? t('more')}
          <ChevronLeftIcon size={iconSize} />
        </span>
      ) : (
        <CustomLink
          className={mergeClass(styles.more, className)}
          href={href ?? '#'}
          target={target}
        >
          {children ?? t('more')}
          <ChevronLeftIcon size={iconSize} />
        </CustomLink>
      )}
    </>
  );
};
export default More;