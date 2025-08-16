import IconProps from 'modules/Shared/Models';

const MoreVerticalIcon = ({
  size = 24,
  className,
  color = 'currentColor',
  ...rest
}: IconProps) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      stroke={color}
      viewBox="0 0 25 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        d="M12.4631 13C13.0154 13 13.4631 12.5523 13.4631 12C13.4631 11.4477 13.0154 11 12.4631 11C11.9108 11 11.4631 11.4477 11.4631 12C11.4631 12.5523 11.9108 13 12.4631 13Z"
        stroke={color}
        strokeLinecap="round"
        fill={color}
        strokeLinejoin="round"
      />
      <path
        d="M12.4631 6C13.0154 6 13.4631 5.55228 13.4631 5C13.4631 4.44772 13.0154 4 12.4631 4C11.9108 4 11.4631 4.44772 11.4631 5C11.4631 5.55228 11.9108 6 12.4631 6Z"
        stroke={color}
        fill={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.4631 20C13.0154 20 13.4631 19.5523 13.4631 19C13.4631 18.4477 13.0154 18 12.4631 18C11.9108 18 11.4631 18.4477 11.4631 19C11.4631 19.5523 11.9108 20 12.4631 20Z"
        stroke={color}
        fill={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default MoreVerticalIcon;
