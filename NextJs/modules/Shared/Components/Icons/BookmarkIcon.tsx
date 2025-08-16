import IconProps from 'modules/Shared/Models';

const BookmarkIcon = ({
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
      stroke={color}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        d="M19.4631 21L12.4631 16L5.46313 21V5C5.46313 4.46957 5.67385 3.96086 6.04892 3.58579C6.42399 3.21071 6.9327 3 7.46313 3H17.4631C17.9936 3 18.5023 3.21071 18.8773 3.58579C19.2524 3.96086 19.4631 4.46957 19.4631 5V21Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default BookmarkIcon;
