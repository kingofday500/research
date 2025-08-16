import IconProps from 'modules/Shared/Models';

const GridIcon = ({ size = 20, ...rest }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      {...rest}
    >
      <path
        d="M8.96934 1H3.30268C2.80171 1 2.32127 1.21071 1.96703 1.58579C1.6128 1.96086 1.41379 2.46957 1.41379 3V17C1.41379 17.5304 1.6128 18.0391 1.96703 18.4142C2.32127 18.7893 2.80171 19 3.30268 19H8.96934M8.96934 1H16.5249C17.0259 1 17.5063 1.21071 17.8605 1.58579C18.2148 1.96086 18.4138 2.46957 18.4138 3V12M8.96934 1V12M8.96934 19V12M8.96934 19H16.5249C17.0259 19 17.5063 18.7893 17.8605 18.4142C18.2148 18.0391 18.4138 17.5304 18.4138 17V12M8.96934 12H18.4138"
        stroke="white"
        strokeWidth="1.5"
      />
    </svg>
  );
};
export default GridIcon;
