import IconProps from 'modules/Shared/Models';

const EditIcon = ({ size = 24, color = '#323E54', ...rest }: IconProps) => {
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
        d="M11.1724 4H4.17242C3.64199 4 3.13328 4.21071 2.75821 4.58579C2.38314 4.96086 2.17242 5.46957 2.17242 6V20C2.17242 20.5304 2.38314 21.0391 2.75821 21.4142C3.13328 21.7893 3.64199 22 4.17242 22H18.1724C18.7029 22 19.2116 21.7893 19.5866 21.4142C19.9617 21.0391 20.1724 20.5304 20.1724 20V13"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.6724 2.50001C19.0702 2.10219 19.6098 1.87869 20.1724 1.87869C20.735 1.87869 21.2746 2.10219 21.6724 2.50001C22.0702 2.89784 22.2937 3.4374 22.2937 4.00001C22.2937 4.56262 22.0702 5.10219 21.6724 5.50001L12.1724 15L8.17242 16L9.17242 12L18.6724 2.50001Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default EditIcon;
