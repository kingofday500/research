import { mergeClass } from 'helpers/utils/string';
import sharedContext from 'modules/Shared/Context';
import styles from "public/styles/app/public-layout/goftino-btn.module.scss";
import { useContext } from 'react';
import HandsFree from '../Icons/HandsFree';
const GoftinoBtn = () => {
    const sharedCtx = useContext(sharedContext);

    return (
        <div
            className={mergeClass(styles.wrapper,"only-desktop")}
            onClick={sharedCtx.openChat}

        >
            <HandsFree size={40} color='var(--textBtn)' />
        </div>
    )
}

export default GoftinoBtn