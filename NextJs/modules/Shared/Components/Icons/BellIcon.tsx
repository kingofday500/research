import IconProps from 'modules/Shared/Models';

const BellIcon = ({ size = 24, color = '#323E54', ...rest }: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      stroke={color}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.1724 8C18.1724 6.4087 17.5403 4.88258 16.4151 3.75736C15.2898 2.63214 13.7637 2 12.1724 2C10.5811 2 9.055 2.63214 7.92978 3.75736C6.80457 4.88258 6.17242 6.4087 6.17242 8C6.17242 15 3.17242 17 3.17242 17H21.1724C21.1724 17 18.1724 15 18.1724 8Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.9024 21C13.7266 21.3031 13.4743 21.5547 13.1707 21.7295C12.867 21.9044 12.5228 21.9965 12.1724 21.9965C11.822 21.9965 11.4778 21.9044 11.1742 21.7295C10.8706 21.5547 10.6182 21.3031 10.4424 21"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default BellIcon;
