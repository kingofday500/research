import IconProps from 'modules/Shared/Models';

const ChevronUpWithBgIcon = ({ size = 24, color = '#787B86' }: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={size} height={size} rx="8" fill="#F3F5F9" />
      <path
        d="M18 15L12 9L6 15"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default ChevronUpWithBgIcon;
