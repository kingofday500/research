const ChartIcon = ({
  color = '#9575CD',
  width = '48',
  height = '48',
  strokeWidth = '3',
}: {
  color?: string;
  width?: string;
  height?: string;
  strokeWidth?: string;
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 48 49"
      fill="none"
    >
      <path
        d="M6 44.5H42"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.2 17.26H8C6.9 17.26 6 18.16 6 19.26V36.5C6 37.6 6.9 38.5 8 38.5H11.2C12.3 38.5 13.2 37.6 13.2 36.5V19.26C13.2 18.16 12.3 17.26 11.2 17.26Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5999 10.88H22.3999C21.2999 10.88 20.3999 11.78 20.3999 12.88V36.5C20.3999 37.6 21.2999 38.5 22.3999 38.5H25.5999C26.6999 38.5 27.5999 37.6 27.5999 36.5V12.88C27.5999 11.78 26.6999 10.88 25.5999 10.88Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 4.5H36.8C35.7 4.5 34.8 5.4 34.8 6.5V36.5C34.8 37.6 35.7 38.5 36.8 38.5H40C41.1 38.5 42 37.6 42 36.5V6.5C42 5.4 41.1 4.5 40 4.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChartIcon;
