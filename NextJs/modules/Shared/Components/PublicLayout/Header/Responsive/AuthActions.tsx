import { navigateToSignIn } from 'config/routes';
import { User } from 'iconsax-react';
import sharedContext from 'modules/Shared/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, SingleMenu, TSingleMenuItem } from 'react-kod';
const AuthActions = ({
  userMenus,
  onClick,
}: {
  userMenus: TSingleMenuItem[];
  onClick: (key: string) => void;
}) => {
  const { t } = useTranslation();
  const sharedCtx = useContext(sharedContext);
  const handleLogin = () => {
    navigateToSignIn();
  };
  return sharedCtx.auth ? (
    <>
      <SingleMenu
        anchor={<User size={18} />}
        id="auth-menu"
        items={userMenus}
        onClick={onClick}
        className="left-menu"
      />
      <span className="user-name">
        {sharedCtx.auth.firstName} {sharedCtx.auth.lastName}
      </span>
    </>
  ) : (
    <Button
      id="btn-auth"
      onClick={handleLogin}
      className="register-btn"
      variant="solid"
      size="medium"
    >
      {t('enter')} / {t('register')}
    </Button>
  );
};

export default AuthActions;
