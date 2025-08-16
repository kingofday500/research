import { useContext } from 'react';
import { Button } from 'react-kod';
import MainContext from 'modules/Option/MarketMap/Contexts/MainContext';
import styles from 'public/styles/app/tools/market-map/index.module.scss';
import { Legend } from 'modules/Tools/MarketMap/model';

const Legends = () => {
  const { toggleHeatMapLegend, heatMap } = useContext(MainContext);
  const handleToggle = (l: Legend) => {
    //updateData();
    toggleHeatMapLegend(l);
  };
  return (
    <div className={styles.legends} id="legends">
      {heatMap.showCase?.legends?.map((l, idx) => (
        <Button
          key={idx}
          style={{
            backgroundColor: l.disabled ? 'var(--disabledBg)' : l.color,
            color: l.disabled ? 'var(--disabledText)' : 'var(--bg)',
          }}
          onClick={() => handleToggle(l)}
          data-e2e-id="heat-map-legend"
        >
          {l.title}
        </Button>
      ))}
    </div>
  );
};
export default Legends;
