const EmptyPieChart = ({
  text,
  size = 160,
}: {
  text?: string;
  size?: number;
}) => {
  return (
    <div className="empty text-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 159"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M80 159C123.907 159 159.5 123.407 159.5 79.5C159.5 35.5934 123.907 0 80 0C36.0934 0 0.5 35.5934 0.5 79.5C0.5 123.407 36.0934 159 80 159ZM80 135C110.652 135 135.5 110.152 135.5 79.5C135.5 48.8482 110.652 24 80 24C49.3482 24 24.5 48.8482 24.5 79.5C24.5 110.152 49.3482 135 80 135Z"
          fill="#E0E3EB"
        />
        <circle cx="68.5" cy="74" r="7" fill="#E0E3EB" />
        <circle cx="92" cy="74" r="7" fill="#E0E3EB" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M79.0174 105.333C75.0137 106.145 71.7198 107.738 69.9709 109.262C68.7217 110.35 66.8267 110.22 65.7382 108.971C64.6498 107.722 64.78 105.827 66.0292 104.738C68.7803 102.341 73.1309 100.405 77.8244 99.4526C82.5573 98.4924 88.014 98.455 93.0165 100.256C94.5753 100.818 95.384 102.536 94.8226 104.095C94.2613 105.654 92.5425 106.463 90.9836 105.902C87.275 104.566 82.9817 104.529 79.0174 105.333Z"
          fill="#E0E3EB"
        />
      </svg>
      {!!text && <p>{text}</p>}
    </div>
  );
};
export default EmptyPieChart;
