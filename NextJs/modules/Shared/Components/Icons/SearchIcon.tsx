import IconProps from 'modules/Shared/Models';

const SearchIcon = ({
  size = 24,
  className,
  color = '#323E54',
  ...rest
}: IconProps) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        d="M11.5 21.0083C16.7467 21.0083 21 16.755 21 11.5083C21 6.2616 16.7467 2.0083 11.5 2.0083C6.25329 2.0083 2 6.2616 2 11.5083C2 16.755 6.25329 21.0083 11.5 21.0083Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 22.0083L20 20.0083"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default SearchIcon;
