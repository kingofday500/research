const CompareIcon = ({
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
      width={width}
      height={height}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17 10H7C5.89543 10 5 10.8954 5 12V36C5 37.1046 5.89543 38 7 38H17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M31 38L41 38C42.1046 38 43 37.1046 43 36L43 12C43 10.8954 42.1046 10 41 10L31 10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <line
        x1="24.5"
        y1="5.5"
        x2="24.5"
        y2="42.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
};

export default CompareIcon;
