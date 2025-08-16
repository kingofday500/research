import Highcharts from 'highcharts/highstock';

const useHighstock = () => {
  return () => {
    Highcharts.setOptions({
      xAxis: {
        dateTimeLabelFormats: {
          day: '%m/%d',
          week: '%m/%d',
          month: '%Y/%B',
          year: '%Y',
        },
      },
    });

    const formatDate = (options: Intl.DateTimeFormatOptions) => (ts: number) =>
      new Intl.DateTimeFormat('fa-IR', options).format(new Date(ts)).replace("'", '');

    const customFormats = {
      a: formatDate({ weekday: 'short' }),
      A: formatDate({ weekday: 'long' }),
      d: formatDate({ day: '2-digit' }),
      e: formatDate({ day: 'numeric' }),
      b: formatDate({ month: '2-digit' }),
      B: formatDate({ month: '2-digit' }),
      m: formatDate({ month: '2-digit' }),
      y: formatDate({ year: 'numeric' }),
      Y: formatDate({ year: 'numeric' }),
    };

    Object.entries(customFormats).forEach(([key, fn]) => {
      Highcharts.dateFormats[key] = fn;
    });
  };
};
export default useHighstock;