import IconProps from 'modules/Shared/Models';

const CalendarIcon = ({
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
        d="M19.4631 4H5.46313C4.35857 4 3.46313 4.89543 3.46313 6V20C3.46313 21.1046 4.35857 22 5.46313 22H19.4631C20.5677 22 21.4631 21.1046 21.4631 20V6C21.4631 4.89543 20.5677 4 19.4631 4Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.4631 2V6"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.46313 2V6"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.46313 10H21.4631"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default CalendarIcon;
