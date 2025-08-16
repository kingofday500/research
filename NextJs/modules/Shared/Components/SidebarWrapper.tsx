import styles from 'public/styles/app/shared/sidebar-wrapper.module.scss';
import {
  ComponentType,
  ElementType,
  ReactNode,
  useEffect,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, BreadcrumbItemProps } from 'react-kod';
import Title from './Title';

interface SidebarWrapperProps {
  as?: keyof JSX.IntrinsicElements | ComponentType<any>;
  breadCrumbItems?: BreadcrumbItemProps[];
  breadCrumbFrontComp?: ReactNode;
  className?: string;
  id?: string;
  header?: {
    title: string;
    attention?: string;
    moreLink?: string;
  };

  tabFooter?: ElementType;
  customHead?: ReactNode;
  tabFooterAction?: () => void;
  children?: ReactNode;
  hideTabsInMobileSize?: boolean;
}

const SidebarWrapper = ({
  as: Component = 'div',
  header,
  className,
  id,
  children,
  breadCrumbItems,
  breadCrumbFrontComp,
  tabFooter,
  hideTabsInMobileSize,
  tabFooterAction,
  customHead,
}: SidebarWrapperProps) => {
  const isFirstLoad = useRef<boolean>(true);
  const TabFooter = tabFooter;
  const { t } = useTranslation();
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    // afterToggleMinimized?.(minimized);
  }, []);
  return (
    <Component
      className={`${styles['sidebar-wrapper']}${
        !!breadCrumbItems ? ` ${styles['with-breadcrumb']}` : ''
      }${!!header ? ' with-header' : ''}${
        hideTabsInMobileSize ? ' lg-up' : ''
      } ${className ?? ''}`}
      id={id}
    >
      {!!breadCrumbItems && (
        <section className={styles.nav}>
          <Breadcrumb items={breadCrumbItems} />
          {!!breadCrumbFrontComp && breadCrumbFrontComp}
        </section>
      )}
      {header ? (
        <section className={styles.heading}>
          <Title as="h1" size={'extra-large'}>
            {header.title}
          </Title>
          {!!header.attention && (
            <div className="attention">
              <p>
                <span className="red">{t('attention')}: </span>
                {t('fundscreenerModalAlert')}{' '}
                <a href={header.moreLink} className="more">
                  {t('more')}...
                </a>
              </p>
            </div>
          )}
        </section>
      ) : null}
      {customHead}
      <div className={styles.main_content}>
        <ul className={styles.sidebar}>
          {!!TabFooter && (
            <li className={`footer-tab vertical-scroll-bar`}>
              {<TabFooter onClick={tabFooterAction ? tabFooterAction : null} />}
            </li>
          )}
        </ul>
        <div className={styles.content}>{children}</div>
      </div>
    </Component>
  );
};
export default SidebarWrapper;
