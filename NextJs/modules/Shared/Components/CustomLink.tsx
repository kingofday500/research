import Link from 'next/link';
import { HTMLAttributeAnchorTarget, ReactNode } from 'react';
import { UrlObject } from 'url';

export interface LinkProps {
  href: string | UrlObject | undefined;
  children?: ReactNode;
  ariaLabel?: string;
  prefetch?: boolean;
  disabled?: boolean;
  target?: HTMLAttributeAnchorTarget;
  [key: string]: any;
}
const CustomLink = ({
  href,
  children,
  disabled,
  prefetch,
  ariaLabel,
  target,
  ...rest
}: LinkProps): JSX.Element => {
  return (
    <Link
      href={disabled || typeof href === 'undefined' ? '#' : href}
      prefetch={typeof prefetch === 'undefined' ? false : prefetch}
      aria-label={ariaLabel}
      target={target}
      {...rest}
    >
      {children}
    </Link>
  );
};
export default CustomLink;
