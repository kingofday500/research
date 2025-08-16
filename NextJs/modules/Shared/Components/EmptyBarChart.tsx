const EmptyBarChart = ({
  text,
  textColor,
  size = 'default',
  className,
}: {
  text?: string;
  textColor?: string;
  size?: 'small' | 'default' | number;
  className?: string;
}) => {
  const defaultColor = 'var(--gray)';
  const dimension =
    typeof size === 'number' ? size : size === 'default' ? 86 : 46;
  return (
    <div className={`empty text-center ${className}`}>
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 86 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 23C0 19.6863 2.68629 17 6 17H12C15.3137 17 18 19.6863 18 23V84H0V23Z"
          fill="#E0E3EB"
        />
        <path
          d="M34 49C34 45.6863 36.6863 43 40 43H46C49.3137 43 52 45.6863 52 49V84H34V49Z"
          fill="#E0E3EB"
        />
        <path
          d="M68 6C68 2.68629 70.6863 0 74 0H80C83.3137 0 86 2.68629 86 6V84H68V6Z"
          fill="#E0E3EB"
        />
      </svg>
      {!!text && <p style={{ color: textColor ?? defaultColor }}>{text}</p>}
    </div>
  );
};
export default EmptyBarChart;
