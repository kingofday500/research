import IconProps from 'modules/Shared/Models';

const InfoIcon = ({ size = 24, color = '#323E54', ...rest }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 12 13"
    >
      <g
        stroke="#787B86"
        strokeLinecap="round"
        strokeLinejoin="round"
        clipPath="url(#clip0_33049_317)"
      >
        <path d="M6 11.154a5 5 0 100-10 5 5 0 000 10zM6 8.154v-2M6 4.154h.005"></path>
      </g>
      <defs>
        <clipPath id="clip0_33049_317">
          <path
            fill="#fff"
            d="M0 0H12V12H0z"
            transform="translate(0 .154)"
          ></path>
        </clipPath>
      </defs>
    </svg>
  );
};
export default InfoIcon;
