import { ReactNode } from 'react';
interface Props {
  children: ReactNode;
  value: number;
  title?: string;
  className?: string;
  [key: string]: any;
}
const RedGreenText = (props: Props) => {
  const { children, value, title, className = '', ...rest } = props;

  const computedClassName = `
  red-green-text
  ${className ? 'ltr' : ''}
  ${className}
  ${value === 0 ? '' : value > 0 ? 'green' : 'red'}
`.trim().replace(/\s+/g, ' ');

  return (
    <span
      title={title}
      className={computedClassName}
      {...rest}
    >
      {children}
    </span>
  );
};

export default RedGreenText;
