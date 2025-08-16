import IconProps from 'modules/Shared/Models';

const ArchiveIcon = ({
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
      <g clipPath="url(#clip0_1_600)">
        <path
          d="M21.4631 8V21H3.46313V8"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.4631 3H1.46313V8H23.4631V3Z"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.4631 12H14.4631"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_1_600">
          <rect
            width="24"
            height="24"
            fill="white"
            transform="translate(0.463135)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export default ArchiveIcon;
