const ShortArrowLeft = ({ color = "#fff", size = 24 }: { color?: string, size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="none"
    viewBox="0 0 16 16"
  >
    <path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M12.667 8H3.333M8 12.667 3.333 8 8 3.333"
    ></path>
  </svg>
);

export default ShortArrowLeft;
