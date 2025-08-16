import IconProps from 'modules/Shared/Models';

const BarChartIcon = ({
  size = 24,
  className,
  color = '#323E54',
  ...rest
}: IconProps) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      stroke={color}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.4631 20V10"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.4631 20V4"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.46313 20V16"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default BarChartIcon;
