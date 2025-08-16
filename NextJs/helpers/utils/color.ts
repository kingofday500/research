import { Theme } from 'modules/Shared/Models';
import { InstrumentColorEnum } from 'modules/Shared/Models/Screener2';

export const conditionalColor = (
  value: number | null | undefined,
  theme?: Theme
): string | undefined => {
  if (value === null || value == undefined) return undefined;
  if (value === 0) return 'var(--text)';
  else if (value > 0) return 'var(--green)';
  else return 'var(--red)';
};

export const convertHexToRGBA = (hexCode: string, opacity: number) => {
  let hex = hexCode.replace('#', '');

  if (hex.length === 3) {
    hex = `${hex[0]}${hex[0]}${hex[1]}${hex[1]}${hex[2]}${hex[2]}`;
  }

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  /* Backward compatibility for whole number based opacity values. */
  if (opacity > 1 && opacity <= 100) {
    opacity = opacity / 100;
  }

  return `rgba(${r},${g},${b},${opacity})`;
};
export const getInstrumentColor = (color?: string | null): string => {
  if (!color || color === null) return 'var(--text)';
  switch (color) {
    case InstrumentColorEnum.orange:
      return 'var(--orange)';
    case InstrumentColorEnum.red:
      return (color = 'var(--red)');
    case InstrumentColorEnum.yellow:
      return (color = 'var(--yellow)');
    case InstrumentColorEnum.green:
      return (color = 'var(--green)');
    default:
      return (color = 'var(--text)');
  }
};
