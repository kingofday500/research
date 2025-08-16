const StatisticalIcon = ({ color }: { color: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="13"
      fill="none"
      viewBox="0 0 12 13"
    >
      <path stroke={color} strokeWidth="3" d="M10 12.5v-8M2 12.5V7.352" />
      <path stroke={color} strokeWidth="3" d="M6 12.5L6 0.5" />
    </svg>
  );
};

export default StatisticalIcon;
