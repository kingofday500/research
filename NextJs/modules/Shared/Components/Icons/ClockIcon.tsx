import IconProps from 'modules/Shared/Models';

const ClockIcon = ({ size = 24, color = '#323E54', ...rest }: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      stroke={color}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.4629 22C17.9857 22 22.4629 17.5228 22.4629 12C22.4629 6.47715 17.9857 2 12.4629 2C6.94004 2 2.46289 6.47715 2.46289 12C2.46289 17.5228 6.94004 22 12.4629 22Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.4629 6V12L16.4629 14"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default ClockIcon;
