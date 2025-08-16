import { Trash } from 'iconsax-react';
import styles from 'public/styles/app/shared/avatar-group.module.scss';
import CustomImage from './CustomImage';
import CustomLink from './CustomLink';
type List = {
  label: string;
  href: string;
  src: string;
  alt: string;
  actionParam?: any;
};

type Props = {
  list: List[];
  max?: number;
  size?: number;
  displayWhenEmpty?: boolean;
  responsiveMode?: boolean;
  action?: (param: any) => void;
};

const AvatarGroup = ({
  list,
  max,
  size = 38,
  displayWhenEmpty,
  responsiveMode,
  action,
}: Props) => {
  const lengthList = list.length;
  return (
    <div
      id="wrapper-avatars"
      className={` ${styles['wrapper-avatars']} ${displayWhenEmpty ? styles['no-gap'] : ''}`}
    >
      {(lengthList || displayWhenEmpty) && max ? (
        <span className={styles['counter']}>
          {lengthList > max ? max : lengthList}/{max}
        </span>
      ) : null}
      <div className={styles['avatars']}>
        {list.slice(0, max).map((item, index) => (
          <div
            key={index}
            data-testid="avatar-item"
            className={`${styles['avatars__item']} zIndex-${lengthList - index} ${responsiveMode ? styles['stretched'] : ''}`}
          >
            <CustomLink
              href={!responsiveMode ? item.href : '#'}
              target={'_self'}
            >
              <CustomImage
                src={item.src}
                avatar
                width={size}
                height={size}
                title={item.label}
                alt={item.alt}
              />
            </CustomLink>
            {action && responsiveMode ? (
              <div
                className={styles['action-wrapper']}
                onClick={() => action?.(item.actionParam)}
              >
                <div className={styles['action-container']}>
                  <Trash color={'var(--red)'} size={12} />
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvatarGroup;
