import { Button } from 'react-kod';

import { useContext } from 'react';
import { MainContext } from '../../context';
import styles from 'public/styles/app/tools/market-map/index.module.scss';
import { mergeClass } from 'helpers/utils/string';

const Legends = () => {
  const { toggleBubbleLegend, bubble } = useContext(MainContext);
  return (
    <div
      className={mergeClass((styles.legends, 'hide-scroll-bar'))}
      id="legends"
    >
      {bubble.legends.map((l, idx) => (
        <Button
          key={idx}
          style={{
            backgroundColor: l.disabled ? 'var(--disabledBg)' : l.color,
            color: l.disabled ? 'var(--disabledText)' : 'var(--bg)',
          }}
          onClick={() => toggleBubbleLegend(l)}
        >
          {l.value}
        </Button>
      ))}
    </div>
  );
};
export default Legends;
