function LockIcon({
  color = '#000',
  size = 16,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 12 13"
      fill="none"
    >
      <path
        d="M3 5.5V4.5C3 2.845 3.5 1.5 6 1.5C8.5 1.5 9 2.845 9 4.5V5.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 11.5H3.5C1.5 11.5 1 11 1 9V8C1 6 1.5 5.5 3.5 5.5H8.5C10.5 5.5 11 6 11 8V9C11 11 10.5 11.5 8.5 11.5Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.99823 8.5H8.00272"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.99774 8.5H6.00223"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.99725 8.5H4.00174"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default LockIcon;
