import PushAnimation from 'modules/Shared/Components/PushAnimation';
import styles from 'public/styles/app/home2/main/bourseIndex.module.scss';
import HomeContext from "../../../Context";
import {useContext} from "react"
export const LastState = () => {
  const homeCtx = useContext(HomeContext);
  return (
    <div className={styles.lastState}>
      <big>
        <PushAnimation
          type="upDownChange"
          value={homeCtx?.bourseIndexToday!.last}
          options={{ decimalLength: 0 }}
        />
      </big>
      <div className={styles.changes}>
        <span className={styles.percent}>
          <PushAnimation
            type="percent"
            options={{
              hasShadowOnChange: false,
              hasChevronIcon: true,
              iconSize: 11,
            }}
            value={homeCtx?.bourseIndexToday!.changePercent}
          />
        </span>
        <span className={styles.price}>
          <PushAnimation
            type="simple"
            value={homeCtx?.bourseIndexToday!.change}
            options={{
              addPositiveSign: true,
              compareWithZero: true,
              disableColor: false,
              hasShadowOnChange: true,
            }}
          />
        </span>
      </div>
    </div>
  );
};
