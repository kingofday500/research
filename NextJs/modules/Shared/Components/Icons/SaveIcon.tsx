import IconProps from 'modules/Shared/Models';

const SaveIcon = ({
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
        d="M19.4629 21H5.46289C4.93246 21 4.42375 20.7893 4.04868 20.4142C3.6736 20.0391 3.46289 19.5304 3.46289 19V5C3.46289 4.46957 3.6736 3.96086 4.04868 3.58579C4.42375 3.21071 4.93246 3 5.46289 3H16.4629L21.4629 8V19C21.4629 19.5304 21.2522 20.0391 20.8771 20.4142C20.502 20.7893 19.9933 21 19.4629 21Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.4629 21V13H7.46289V21"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.46289 3V8H15.4629"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default SaveIcon;
