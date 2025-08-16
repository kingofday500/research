import IconProps from 'modules/Shared/Models';

const RssIcon = ({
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
    >
      <path
        d="M4.46313 11C6.85008 11 9.13927 11.9482 10.8271 13.636C12.5149 15.3239 13.4631 17.6131 13.4631 20"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.46313 4C8.7066 4 12.7763 5.68571 15.7768 8.68629C18.7774 11.6869 20.4631 15.7565 20.4631 20"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.46313 20C6.01542 20 6.46313 19.5523 6.46313 19C6.46313 18.4477 6.01542 18 5.46313 18C4.91085 18 4.46313 18.4477 4.46313 19C4.46313 19.5523 4.91085 20 5.46313 20Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default RssIcon;
