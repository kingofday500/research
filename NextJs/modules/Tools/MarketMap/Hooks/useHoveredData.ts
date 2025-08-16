import { MainContext } from 'modules/Tools/MarketMap/context';
import { useContext, useEffect, useState } from 'react';
import { THoveredData } from '../model';
const useHoveredData = () => {
  const ctx = useContext(MainContext);
  const [hoveredData, setHoveredData] = useState<THoveredData>(null);

  useEffect(() => {
    if (ctx?.hoveredDataSetter) {
      ctx.hoveredDataSetter.current = setHoveredData;
    }
  }, []);

  return hoveredData;
};

export default useHoveredData;
