import { ReactNode } from 'react';
import { Button, IButtonProps } from 'react-kod';
import CustomLink from './CustomLink';
interface LinkButtonProps extends IButtonProps {
  href: string;
  children: ReactNode;
  target?: string;
  //   btnClassname :
  [key: string]: any;
}
const LinkButton = ({
  href,
  icon,
  children,
  id,
  className,
  variant = 'link',
  target,
  ...rest
}: LinkButtonProps) => {
  return (
    <CustomLink
      className={`link-button ${className ?? ''}`}
      href={href}
      id={id}
      target={target}
    >
      <Button variant={variant} icon={icon} {...rest}>
        {children}
      </Button>
    </CustomLink>
  );
};
export default LinkButton;
