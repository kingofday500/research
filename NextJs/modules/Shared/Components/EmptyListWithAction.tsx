import { Filter } from 'iconsax-react';
import Image from 'next/image';
import NotFoundImage from 'public/img/fund-screener-no-data.svg';
import styles from 'public/styles/app/shared/empty-list-with-action.module.scss';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
interface Props {
  onClick?: () => void;
  text?: string | ReactNode;
  actionText?: string;
  actionIcon?: ReactNode;
}
const EmptyListWithAction = ({
  onClick,
  text,
  actionText,
  actionIcon,
}: Props) => {
  const { t } = useTranslation();
  return (
    <div className={styles['empty-list-with-action']}>
      <div className={styles['image']}>
        <Image
          width={85}
          height={80}
          src={NotFoundImage}
          alt="Not Found Image"
        />
        <h3>{text ?? t('noSearchResultFound')}</h3>
        <Button onClick={onClick} style={{ pointerEvents: 'all' }}>
          {actionIcon ?? <Filter size={18} color={'var(--textBtn)'} />}
          {actionText ?? t('changeFilters')}
        </Button>
      </div>
    </div>
  );
};
export default EmptyListWithAction;
