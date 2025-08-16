import IconProps from 'modules/Shared/Models';

const CandleChartIcon = ({
  size = 24,
  className,
  color = 'currentColor',
  ...rest
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="18"
      fill={color}
      viewBox="0 0 12 18"
    >
      <path
        fill={color}
        d="M3.953 3H3.31V.428H2.024V3h-.642a.857.857 0 00-.858.857v10.286a.857.857 0 00.858.857h.642v2.571H3.31V15h.643a.857.857 0 00.857-.857V3.857A.857.857 0 003.953 3zM1.81 13.714V4.286h1.714v9.428H1.81zm6.857-2.571V6.857h1.715v4.286H8.667zm.206-5.572h-.634a.857.857 0 00-.857.857v5.143a.857.857 0 00.857.857h.643V15h1.285v-2.572h.643a.857.857 0 00.857-.857V6.428a.857.857 0 00-.857-.857h-.651V3H8.873V5.57z"
      ></path>
    </svg>
  );
};
export default CandleChartIcon;
