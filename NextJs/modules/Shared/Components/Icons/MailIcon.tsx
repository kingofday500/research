import IconProps from 'modules/Shared/Models';

const MailIcon = ({
  size = 19,
  className,
  color = '#323E54',
  ...rest
}: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.3333 3.16663H2.66666C1.93332 3.16663 1.33332 3.76663 1.33332 4.49996V12.5C1.33332 13.2333 1.93332 13.8333 2.66666 13.8333H13.3333C14.0667 13.8333 14.6667 13.2333 14.6667 12.5V4.49996C14.6667 3.76663 14.0667 3.16663 13.3333 3.16663Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.33332 4.5L7.99999 9.16667L14.6667 4.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default MailIcon;
