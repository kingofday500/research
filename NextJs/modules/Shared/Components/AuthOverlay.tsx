import { navigateToSignIn } from 'config/routes';
import { EyeSlash } from 'iconsax-react';
import SharedContext from 'modules/Shared/Context';
import stylesClass from 'public/styles/app/shared/auth-overlay.module.scss';
import { CSSProperties, memo, useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Spinner } from 'react-kod';
import useStyleGuardian from '../Hooks/useStyleGuardian';
import { mergeClass } from 'helpers/utils/string';
const AuthOverlay = ({
  styles = {},
  id,
  hideOverlay,
}: {
  id?: string;
  styles?: CSSProperties;
  hideOverlay?: Boolean;
}) => {
  const { t } = useTranslation();
  const { auth, authenticating } = useContext(SharedContext);
  const refOverlay = useRef<HTMLDivElement>(null);
  useStyleGuardian(refOverlay, {
    display: hideOverlay ? 'none' : auth ? 'none' : 'flex',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backdropFilter: 'blur(10px)',
    background: '#FFFFFF4D',
    zIndex: '1',
    ...styles,
  } as Record<string, string>);
  return (
    <div
      id={id}
      ref={refOverlay}
      className={mergeClass('auth-overlay', stylesClass.wrapper, [
        authenticating,
        'center',
      ])}
    >
      {!authenticating && <>
          <EyeSlash />
          <p>{t('loginToSystemForUsingSection')}</p>
          <Button onClick={navigateToSignIn}>{t('loginToSystem')}</Button>
        </>
      }
    </div>
  );
};
export default AuthOverlay;
