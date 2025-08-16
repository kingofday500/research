interface themedColors {
  bg: string;
  text: string;
  hover: string;
  disabledBg: string;
}
interface colorsModel {
  dark: themedColors;
  light: themedColors;
  [key: string]: any;
}
export const colors: colorsModel = {
  dark: {
    bg: '#131722',
    hover: 'rgb(47,50,65)',
    text: '#d1d4dc',
    disabledBg: '#2a2e39',
  },
  light: {
    bg: '#fff',
    hover: 'rgb(243,245,249)',
    text: '#323e54',
    disabledBg: '#f0f3fa',
  },
};
export default colors;
