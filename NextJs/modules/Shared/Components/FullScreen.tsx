import CloseIcon from 'modules/Shared/Components/Icons/ClosedIcon';
import styles from 'public/styles/app/shared/full-screen.module.scss';
import { ReactNode, forwardRef, useImperativeHandle, useState } from 'react';
import { Button } from 'react-kod';
import useLockBodyScroll from '../Hooks/useLockBodyScroll';
import { mergeClass } from 'helpers/utils/string';

type FullScreenProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

export interface FullScreenComponent {
  handleToggle: () => void;
  isFullScreen?: boolean;
}

const FullScreen: React.ForwardRefRenderFunction<
  FullScreenComponent,
  FullScreenProps
> = ({ children, id, className }, ref) => {
  const [isFullScreen, setToggle] = useState(false);
  const [returningToDefault, setReturningToDefault] = useState(false);

  const handleToggle = () => {
    if (isFullScreen) {
      setReturningToDefault(true);
      setTimeout(() => {
        setToggle(false);
        setReturningToDefault(false);
      }, 500); // Match this duration with `resize-down` animation time
    } else {
      setToggle(true);
    }
  };

  useImperativeHandle(ref, () => ({
    handleToggle,
    isFullScreen,
  }));

  useLockBodyScroll(isFullScreen);

  return (
    <div
      id={id}
      className={mergeClass(
        'full-screen',
        className,
        styles.wrapper,
        [isFullScreen, styles.isFullscreen],
        [returningToDefault, styles.returningToDefault]
      )}
      data-status={isFullScreen ? 'full-screen' : 'default'}
    >
      {/* <div className={styles.wrapperOperation}>
        <Button className={styles.closeBtn} onClick={handleToggle}>
          <CloseIcon size={24} />
        </Button>
      </div> */}
      {children}
    </div>
  );
};

export default forwardRef(FullScreen);
