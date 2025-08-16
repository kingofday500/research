import IconProps from 'modules/Shared/Models';

const DoubleChevronDownIcon = ({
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
        d="M7.46289 13L12.4629 18L17.4629 13"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.46289 6L12.4629 11L17.4629 6"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default DoubleChevronDownIcon;
