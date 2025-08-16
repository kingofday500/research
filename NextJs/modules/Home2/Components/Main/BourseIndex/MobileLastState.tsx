import { mergeClass } from 'helpers/utils/string';
import PushAnimation from 'modules/Shared/Components/PushAnimation';
import styles from 'public/styles/app/home2/main/bourseIndex.module.scss';
import { useContext } from "react";
import HomeContext from "../../../Context";
export const MobileLastState = () => {
  const homeCtx = useContext(HomeContext);
  return (
    <section className={mergeClass(styles.mobileLastState, 'only-mobile')}>
      <PushAnimation type="percent" value={homeCtx?.bourseIndexToday!.changePercent} />
      <PushAnimation
        type="upDownChange"
        className={styles.index}
        value={homeCtx?.bourseIndexToday!.last}
      />
    </section>
  );
};
