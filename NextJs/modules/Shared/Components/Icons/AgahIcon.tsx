const AgahIcon = ({ isActive }: { isActive?: boolean }) => {
  return isActive ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="54"
      height="54"
      fill="none"
      viewBox="0 0 54 54"
    >
      <g
        fillRule="evenodd"
        clipRule="evenodd"
        filter="url(#filter0_d_2045_5208)"
      >
        <path
          fill="#323E54"
          d="M26.897 5a21.9 21.9 0 0 0-9.347 2.113 21.9 21.9 0 0 0-7.557 5.911 22 22 0 0 0-4.323 8.58 22.07 22.07 0 0 0 3.582 18.417 21.95 21.95 0 0 0 7.222 6.319 21.87 21.87 0 0 0 18.67 1.056 287 287 0 0 1-3.438-8.123 13.08 13.08 0 0 1-8.183.407 13.1 13.1 0 0 1-6.827-4.544 13.196 13.196 0 0 1-.507-15.61 13.13 13.13 0 0 1 6.517-4.98 13.08 13.08 0 0 1 8.192-.13 13.12 13.12 0 0 1 6.67 4.772A13.2 13.2 0 0 1 40.119 27H49a22.1 22.1 0 0 0-1.706-8.448 22.1 22.1 0 0 0-4.8-7.149 22 22 0 0 0-7.164-4.759A21.9 21.9 0 0 0 26.897 5"
        ></path>
        <path
          fill="#007EE5"
          d="m26.886 27.012 4.821 12.247a12.83 12.83 0 0 0 6.14-4.784 12.9 12.9 0 0 0 2.26-7.463z"
        ></path>
      </g>
      <defs>
        <filter
          id="filter0_d_2045_5208"
          width="54"
          height="54"
          x="0"
          y="0"
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
          <feColorMatrix
            in="SourceAlpha"
            result="hardAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          ></feColorMatrix>
          <feOffset></feOffset>
          <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
          <feColorMatrix values="0 0 0 0 0.266667 0 0 0 0 0.541176 0 0 0 0 1 0 0 0 1 0"></feColorMatrix>
          <feBlend
            in2="BackgroundImageFix"
            result="effect1_dropShadow_2045_5208"
          ></feBlend>
          <feBlend
            in="SourceGraphic"
            in2="effect1_dropShadow_2045_5208"
            result="shape"
          ></feBlend>
        </filter>
      </defs>
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="44"
      height="44"
      fill="none"
      viewBox="0 0 44 44"
    >
      <path
        fill="#323E54"
        fillRule="evenodd"
        d="M21.897 0a21.9 21.9 0 0 0-9.347 2.113 21.9 21.9 0 0 0-7.557 5.911 22 22 0 0 0-4.323 8.58 22.07 22.07 0 0 0 3.582 18.417 21.95 21.95 0 0 0 7.222 6.319 21.87 21.87 0 0 0 18.67 1.056 287 287 0 0 1-3.438-8.123 13.08 13.08 0 0 1-8.183.407 13.1 13.1 0 0 1-6.827-4.544 13.197 13.197 0 0 1-.507-15.61 13.12 13.12 0 0 1 6.517-4.98 13.08 13.08 0 0 1 8.192-.13 13.12 13.12 0 0 1 6.67 4.772A13.2 13.2 0 0 1 35.119 22H44a22.1 22.1 0 0 0-1.706-8.448 22.1 22.1 0 0 0-4.8-7.149 22 22 0 0 0-7.164-4.759A21.9 21.9 0 0 0 21.897 0"
        clipRule="evenodd"
      ></path>
      <path
        fill="#007EE5"
        fillRule="evenodd"
        d="m21.886 22.014 4.821 12.247a12.84 12.84 0 0 0 6.14-4.784 12.9 12.9 0 0 0 2.26-7.463z"
        clipRule="evenodd"
      ></path>
    </svg>
  );
};
export default AgahIcon;
