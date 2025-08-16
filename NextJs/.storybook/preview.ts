import type { Preview } from '@storybook/react';
import 'public/styles/app/global.scss';
import 'public/styles/nprogress.css';
import 'react-anpicker/dist/styles.css';
import 'react-kod/dist/styles.css';
import 'config/i18n';
import './styles.scss';
import('highcharts/highstock').then(({ setOptions, dateFormats }) => {
  setOptions({
    // chart:{
    //    backgroundColor:'var(--bg)',
    // },
    xAxis: {
      dateTimeLabelFormats: {
        month: '%B %Y',
        year: '%Y',
      },
    },
  });
  dateFormats['a'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { weekday: 'short' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['A'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { weekday: 'long' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['d'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { day: '2-digit' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['e'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { day: 'numeric' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['b'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { month: 'short' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['B'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { month: 'long' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['m'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { month: '2-digit' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['y'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { year: 'numeric' })
      .format(new Date(ts))
      .replace("'", '');
  };
  dateFormats['Y'] = function (ts: number) {
    return new Intl.DateTimeFormat('fa-IR', { year: 'numeric' })
      .format(new Date(ts))
      .replace("'", '');
  };
});
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
