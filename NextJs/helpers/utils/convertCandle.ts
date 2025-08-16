import { CandleData } from 'helpers/models';

export const convertStringToCandle = (data: string): CandleData => {
  const splitedString = data.split('|');
  const currentDate = new Date();
  const [h, m] = splitedString[0].split(':');
  return {
    x: new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate(),
      parseInt(h),
      parseInt(m)
    ).getTime(), //dateTime
    open: parseFloat(splitedString[1]),
    high: parseFloat(splitedString[2]),
    low: parseFloat(splitedString[3]),
    close: parseFloat(splitedString[4]),
  };
};
