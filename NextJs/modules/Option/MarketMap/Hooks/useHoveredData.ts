import MainContext from 'modules/Option/MarketMap/Contexts/MainContext';
import { useContext, useEffect, useState } from 'react';
import { THoveredData } from '../Models';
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
