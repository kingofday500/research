import IconProps from 'modules/Shared/Models';

const GlobeIcon = ({ size = 24, color = '#323E54', ...rest }: IconProps) => {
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
        d="M12.4631 22C17.986 22 22.4631 17.5228 22.4631 12C22.4631 6.47715 17.986 2 12.4631 2C6.94029 2 2.46313 6.47715 2.46313 12C2.46313 17.5228 6.94029 22 12.4631 22Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.46313 12H22.4631"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.4631 2C14.9644 4.73835 16.3859 8.29203 16.4631 12C16.3859 15.708 14.9644 19.2616 12.4631 22C9.96185 19.2616 8.54038 15.708 8.46313 12C8.54038 8.29203 9.96185 4.73835 12.4631 2V2Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default GlobeIcon;
