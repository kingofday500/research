import { useEffect, useState } from 'react';
import { Theme } from '../Models';
import { getData, storeData } from 'helpers/utils/localStorage';
import storageKeys from 'config/storageKeys';

const useTheme = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const handleSetTheme = () => {
    setTheme((s) => {
      const newTheme = s === 'light' ? 'dark' : 'light';
      storeData(storageKeys.theme, newTheme);
      const body = document.getElementsByTagName('body')[0];
      body.classList.remove('dark');
      body.classList.remove('light');
      body.classList.add(newTheme);
      return newTheme;
    });
  };
  useEffect(() => {
    const selectedTheme = getData(storageKeys.theme);
    if (!selectedTheme) return;
    const body = document.getElementsByTagName('body')[0];
    body.classList.remove('dark');
    body.classList.remove('light');
    body.classList.add(selectedTheme);
    setTheme(selectedTheme);
  }, []);
  return {
    theme,
    setTheme: handleSetTheme,
  };
};
export default useTheme;
