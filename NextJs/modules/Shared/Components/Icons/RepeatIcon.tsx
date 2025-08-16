import IconProps from 'modules/Shared/Models';

const RepeatIcon = ({ size = 24, className, color = '#323E54' }: IconProps) => {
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
        d="M17.4631 1L21.4631 5L17.4631 9"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.46313 11V9C3.46313 7.93913 3.88456 6.92172 4.63471 6.17157C5.38485 5.42143 6.40227 5 7.46313 5H21.4631"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.46313 23L3.46313 19L7.46313 15"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.4631 13V15C21.4631 16.0609 21.0417 17.0783 20.2916 17.8284C19.5414 18.5786 18.524 19 17.4631 19H3.46313"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default RepeatIcon;
