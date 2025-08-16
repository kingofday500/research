import { navigateToSignIn } from 'config/routes';
import { ArrowLeft, ArrowRight, User } from 'iconsax-react';
import sharedContext from 'modules/Shared/Context';
import styles from 'public/styles/app/public-layout/header/drawer.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Accordion, Button, Drawer, Panel, TSingleMenuItem } from 'react-kod';
import CustomLink from '../../../CustomLink';
import CloseIcon from '../../../Icons/ClosedIcon';
type MobileMenuProps = {
  activeKeys: string[];
  userMenus: TSingleMenuItem[];
  toggleDrawer: (status: boolean) => void;
  mainMenuItems: any;
};

enum MainRoute {
  stocks,
  fund,
  tools,
  agah,
}
{
  /* deprecate */
}

const DrawerMenu = ({
  mainMenuItems,
  userMenus,
  toggleDrawer,
  activeKeys,
}: MobileMenuProps) => {
  const { t } = useTranslation();
  const [showModal, toggleModal] = useState(false);
  const sharedCtx = useContext(sharedContext);
  return (
    <Drawer id={styles['mobile-drawer']}>
      <div className="heading">
        <Button
          variant="link"
          ariaLabel={t('close')}
          onClick={() => toggleDrawer(false)}
        >
          <CloseIcon size={18} />
        </Button>
      </div>
      {sharedCtx.auth ? (
        <div
          className="after-auth"
          onClick={() => toggleModal(true)}
          role="button"
          aria-label="user-actions"
        >
          <User size={24} />
          <div className="user">{`${sharedCtx.auth?.firstName} ${sharedCtx.auth?.lastName}`}</div>
          <ArrowLeft />
        </div>
      ) : (
        <div className="before-auth">
          <User size={30} />
          <a onClick={navigateToSignIn} target={'_self'}>
            <Button className="register-btn" variant="solid" size="medium">
              <span className="notification" /> {t('enter')} / {t('register')}
            </Button>
          </a>
        </div>
      )}
      <div className="wrapper-accordion">
        <Accordion
          defaultOpen={MainRoute[activeKeys[0] as keyof typeof MainRoute]}
          separation
          gap="lg"
          byShadow
        >
          {mainMenuItems?.map((item: any, index: number) => (
            <Panel
              key={index}
              panelKey={index}
              header={
                <div className="base-route-summary">
                  {item.icon}
                  {item.responsiveIcon}
                  {item.label}
                </div>
              }
            >
              <div className="sub-routes">
                {item?.children?.map((child: any, indexChild: number) => (
                  <CustomLink
                    className={
                      activeKeys[1] === child.key ? 'sub-routes-active' : ''
                    }
                    key={indexChild}
                    href={child.href}
                    disabled={child.disabled}
                  >
                    {child.label}
                  </CustomLink>
                ))}
              </div>
            </Panel>
          ))}
        </Accordion>
      </div>
      {showModal ? (
        <div className={styles['profile-modal']}>
          <div className={styles['profile-header']}>
            <ArrowRight
              role="button"
              aria-label="back"
              onClick={() => toggleModal(false)}
            />
            <div className="user">{`${sharedCtx.auth?.firstName} ${sharedCtx.auth?.lastName}`}</div>
          </div>
          <ul className={styles['profile-content']}>
            {userMenus.map(
              (item, idx) =>
                item && (
                  <li
                    key={idx}
                    className={
                      item.disabled ? 'profile-content_item_disabled' : ''
                    }
                  >
                    {item.href ? (
                      <CustomLink href={item.href}>
                        {item.icon} {item.label}
                      </CustomLink>
                    ) : (
                      <>
                        {item.icon} {item.label}
                      </>
                    )}
                  </li>
                )
            )}
          </ul>
        </div>
      ) : null}
    </Drawer>
  );
};

export default DrawerMenu;
