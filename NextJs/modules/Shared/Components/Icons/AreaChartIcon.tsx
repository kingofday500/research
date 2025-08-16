import IconProps from 'modules/Shared/Models';

const AreaChartIcon = ({
  size = 24,
  className,
  color = 'currentColor',
  ...rest
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="12"
      fill={color}
      viewBox="0 0 18 12"
    >
      <path
        fill={color}
        d="M15.754.3c.686-.651 1.818-.171 1.818.771v9.857c0 .6-.48 1.072-1.072 1.072h-15A1.07 1.07 0 01.43 10.937V6.24c0-.326.154-.634.411-.84l4.492-3.497a1.07 1.07 0 011.337.017l4.011 3.257L15.754.3zm.532 1.269l-5.126 4.92a.643.643 0 01-.857.034L5.992 3.009 1.714 6.35v4.372h14.572V1.569z"
      ></path>
    </svg>
  );
};
export default AreaChartIcon;
