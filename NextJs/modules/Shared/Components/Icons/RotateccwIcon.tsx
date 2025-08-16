import IconProps from 'modules/Shared/Models';

const RotateccwIcon = ({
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
      <g clipPath="url(#clip0_1_689)">
        <path
          d="M1.46289 4V10H7.46289"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.97289 15C4.62128 16.8404 5.85023 18.4202 7.47455 19.5014C9.09887 20.5826 11.0306 21.1066 12.9786 20.9945C14.9266 20.8823 16.7855 20.1402 18.275 18.8798C19.7646 17.6193 20.8041 15.909 21.2371 14.0064C21.6701 12.1037 21.473 10.112 20.6755 8.33109C19.878 6.55024 18.5234 5.07679 16.8157 4.13276C15.108 3.18873 13.1398 2.82526 11.2076 3.09711C9.27534 3.36896 7.4838 4.26142 6.10289 5.63999L1.46289 9.99999"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_1_689">
          <rect
            width="24"
            height="24"
            fill="white"
            transform="translate(0.462891)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export default RotateccwIcon;
