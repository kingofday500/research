import IconProps from "modules/Shared/Models";

const HandsFree = ({ color = "#323E54", size = 24, ...props }: IconProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        fill="none"
        viewBox="0 0 24 24"
        {...props}
    >
        <path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.3}
            d="M3 13.008v-2a9 9 0 1 1 18 0v2M21 13.008v1.637c0 1.953-.738 3.826-2.05 5.207-1.313 1.38-3.093 2.156-4.95 2.156"
        />
        <path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.3}
            d="M21 15.008a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5Zm-18 0a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5ZM11.143 22.008c-.303 0-.594-.126-.808-.351a1.231 1.231 0 0 1-.335-.849v-.6c0-.318.12-.623.335-.848.214-.225.505-.352.808-.352h1.714c.303 0 .594.127.808.352.215.225.335.53.335.848v1.8h-2.857Z"
        />
    </svg>
);

export default HandsFree;