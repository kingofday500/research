import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import styles from 'public/styles/app/shared/empty-list.module.scss';
interface IEmptyListProps {
  id?: string;
  className?: string;
  icon?: ReactNode;
  text?: string;
}
const EmptyList = ({ id, className, icon, text }: IEmptyListProps) => {
  const { t } = useTranslation();
  return (
    <div className={`${styles.emptyList} ${className}`} id={id}>
      {icon ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="50"
          height="59"
          fill="none"
          viewBox="0 0 50 59"
        >
          <g fill="#E0E3EB" clipPath="url(#clip0_28144_216)">
            <path d="M45.625 50.95l-.49-3.97-.72.09-.73.09.49 3.97c.11.88-.52 1.68-1.4 1.79l-34.2 4.2c-.88.11-1.68-.52-1.79-1.4l-5.26-42.88c-.03-.24.14-.46.38-.49l2.84-.32c.4-.04.69-.41.64-.81a.724.724 0 00-.81-.64l-2.84.32h-.02c-1.02.13-1.76 1.08-1.64 2.12l5.26 42.88a3.07 3.07 0 003.42 2.67l34.2-4.2a3.07 3.07 0 002.67-3.42z"></path>
            <path d="M48.975 7.83L42.095.96c-.19-.19-.41-.34-.63-.48v6.97c0 .56.46 1.02 1.02 1.02h4.63c.4 0 .73.33.73.73 0 .4-.33.73-.73.73h-4.63a2.48 2.48 0 01-2.48-2.48V.02c-.07 0-.15-.02-.22-.02h-24.24c-1.81 0-3.27 1.46-3.27 3.27v41.05c0 1.81 1.46 3.27 3.27 3.27h31.13c1.81 0 3.27-1.46 3.27-3.27V10.14c0-.87-.34-1.7-.96-2.31h-.01zm-28.32 10.71h13.3c.4 0 .73.33.73.73 0 .4-.33.73-.73.73h-13.3c-.4 0-.73-.33-.73-.73 0-.4.33-.73.73-.73zM33.955 33h-13.3c-.4 0-.73-.33-.73-.73 0-.4.33-.73.73-.73h13.3c.4 0 .73.33.73.73 0 .4-.33.73-.73.73zm8.7-6.29h-21.99c-.4 0-.73-.33-.73-.73 0-.4.33-.73.73-.73h21.99c.4 0 .73.33.73.73 0 .4-.33.73-.73.73z"></path>
          </g>
          <defs>
            <clipPath id="clip0_28144_216">
              <path
                fill="#fff"
                d="M0 0H49.87V58.59H0z"
                transform="translate(.065)"
              ></path>
            </clipPath>
          </defs>
        </svg>
      )}
      {text ?? t('noDataToShow')}
    </div>
  );
};
export default EmptyList;
