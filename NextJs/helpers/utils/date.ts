import i18n from 'config/i18n';
import { convertFaNumberToEng } from './string';
export const isKabise = (year: number) => {
  if (year > 1244 && year < 1342)
    return [1, 5, 9, 13, 17, 21, 26, 30].includes(year % 33);
  else return [1, 5, 9, 13, 17, 22, 26, 30].includes(year % 33);
};

export const toPersianDate = (
  date: string | Date | null,
  options?: Intl.DateTimeFormatOptions
) => {
  if (!date) return null;
  return new Intl.DateTimeFormat(
    'fa-IR',
    options ?? {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }
  ).format(new Date(date));
};
export const convertFromUnixToDateTime = (value: number): number => {
  return (value - 719162) * 24 * 3600 * 1000;
};
export const convertToDateTime = (
  date: string,
  preferedTime = '12:30:00'
): Date | null => {
  try {
    if (!date) return null;
    return new Date(`${date}${~date.indexOf(':') ? '' : ' ' + preferedTime}`);
  } catch (e) {
    console.log(e);
    return null;
  }
};
export const convertDateTimeToFaDate = (dt: Date | null) => {
  if (!dt) return '';
  const faDate = new Intl.DateTimeFormat('fa-IR').format(dt);
  return faDate
    .replace(/[\u0660-\u0669]/g, function (c) {
      return (c.charCodeAt(0) - 0x0660).toString();
    })
    .replace(/[\u06f0-\u06f9]/g, function (c) {
      return (c.charCodeAt(0) - 0x06f0).toString();
    });
};
export const convertDateOnlyToFaDate = (
  date: string,
  preferedTime = '12:30:00'
) => {
  if (!date) return null;
  const dt = new Date(`${date} ${preferedTime}`);
  return convertDateTimeToFaDate(dt);
};

export const convertDateToFaFullText = (date: string): string => {
  const dt = new Date(`${date} 12:30:00`);
  const fa = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dt);

  return fa.replace(/[\u06F0-\u06F9]/g, (d) =>
    String(d.charCodeAt(0) - 0x06f0)
  );
};

export const convertFaDateToEnDate = (jy: number, jm: number, jd: number) => {
  let gy = null;
  if (jy > 979) {
    gy = 1600;
    jy -= 979;
  } else {
    gy = 621;
  }
  let days =
    365 * jy +
    parseInt((jy / 33).toString()) * 8 +
    parseInt((((jy % 33) + 3) / 4).toString()) +
    78 +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  gy += 400 * parseInt((days / 146097).toString());
  days %= 146097;
  if (days > 36524) {
    gy += 100 * parseInt((--days / 36524).toString());
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * parseInt((days / 1461).toString());
  days %= 1461;
  if (days > 365) {
    gy += parseInt(((days - 1) / 365).toString());
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  let sal_a = [
    0,
    31,
    (gy % 4 == 0 && gy % 100 != 0) || gy % 400 == 0 ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  let gm = null;
  for (gm = 0; gm < 13; gm++) {
    let v = sal_a[gm];
    if (gd <= v) break;
    gd -= v;
  }
  return [gy, gm, gd];
};
export const convertFaDateToDateTime = (
  faDateStr: string | null,
  endTime?: boolean
) => {
  if (!faDateStr) return null;
  let enStr = faDateStr
    .replace(/[\u0660-\u0669]/g, function (c) {
      return (c.charCodeAt(0) - 0x0660).toString();
    })
    .replace(/[\u06f0-\u06f9]/g, function (c) {
      return (c.charCodeAt(0) - 0x06f0).toString();
    });
  let enArr = enStr.split('/');
  const dt = convertFaDateToEnDate(
    parseInt(enArr[0]),
    parseInt(enArr[1]),
    parseInt(enArr[2])
  );
  const ctd = new Date();
  ctd.setFullYear(dt[0]);
  ctd.setMonth(dt[1] - 1);
  ctd.setDate(dt[2]);
  if (endTime) {
    ctd.setHours(23);
    ctd.setMinutes(59);
    ctd.setSeconds(59);
    ctd.setMilliseconds(999);
  } else {
    ctd.setHours(0);
    ctd.setMinutes(0);
    ctd.setSeconds(0);
    ctd.setHours(0);
  }
  return ctd;
};
export const findDataStartPoint = (
  startDate: number,
  data: any[],
  keyProp: string,
  ignoreZeroValue = true
) => {
  let afterPointIdx = data.findIndex(
    (d) =>
      d.date >= startDate &&
      d[keyProp] !== null &&
      (ignoreZeroValue ? d[keyProp] !== 0 : true)
  );
  if (afterPointIdx < 0) return null;
  return data[afterPointIdx];
};
export const findDataMinPoint = (
  minDate: number,
  data: any[],
  keyProp: string
) => {
  let afterPointIdx = data.findIndex(
    (d) => d[keyProp] !== null && d.date >= minDate
  );
  if (afterPointIdx <= 0) return null;
  let beforePointIdx =
    data[afterPointIdx].date - minDate <= minDate - data[afterPointIdx - 1].date
      ? afterPointIdx - 1
      : afterPointIdx - 2;
  if (beforePointIdx < 0) return null;
  return data[beforePointIdx];
};

export const substractDate = (props: {
  offset: number;
  type: 'year' | 'month' | 'week' | 'day' | 'now';
  startDate?: Date | null;
  endOfDay?: boolean;
  reverse?: boolean;
}): Date => {
  let dt = props.startDate ? new Date(props.startDate) : new Date();
  dt.setHours(props.endOfDay ? 23 : 0);
  dt.setMinutes(props.endOfDay ? 59 : 0);
  dt.setMilliseconds(props.endOfDay ? 999 : 0);
  switch (props.type) {
    case 'year':
      let days = 365;
      const pDt = new Intl.DateTimeFormat('fa').format(dt);
      const arr = pDt.split('/').map((n) => convertFaNumberToEng(n));
      if ((arr[1] === 12 && arr[2] === 30) || isKabise(arr[0] - 1))
        days === 366;
      dt.setDate(dt.getDate() + (props.reverse ? days : -1 * days));
      break;
    case 'month':
      dt.setDate(
        props.reverse
          ? dt.getDate() + props.offset * 30
          : dt.getDate() - props.offset * 30
      );
      break;
    case 'week':
      dt.setDate(props.reverse ? dt.getDate() + 7 : dt.getDate() - 7);
      break;
    case 'day':
      dt.setDate(
        props.reverse
          ? dt.getDate() + props.offset
          : dt.getDate() - props.offset
      );
      break;
    default:
      break;
  }
  return dt;
};
export const checkIfToday = (
  inputDate?: string | null,
  options?: {
    showExtraDate: boolean;
    formatOptions?: Intl.DateTimeFormatOptions;
    returnByBoolean?: boolean;
  }
) => {
  if (!inputDate) return '-';
  const currentDate = new Date();
  const today = currentDate.toISOString().split('T')[0];

  const inputDateFormatted = new Date(inputDate).toISOString().split('T')[0];
  if (options && options.returnByBoolean)
    return inputDateFormatted === today ? true : false;
  return inputDateFormatted === today
    ? `${
        options && options.showExtraDate
          ? `${toPersianDate(inputDate, {
              ...options,
              hour: 'numeric',
              minute: 'numeric',
            })} |`
          : ''
      } ${i18n.t('today')}`
    : `${
        options && options.showExtraDate
          ? `${toPersianDate(inputDate, {
              ...options,
              hour: 'numeric',
              minute: 'numeric',
            })} | `
          : ``
      }${toPersianDate(inputDate, options && options.formatOptions)}`;
};

export const getTimeHM = (
  time: string | null | undefined,
  placeholder: string = '-'
) => {
  if (!time) return placeholder;
  let arr = time.split(':');
  if (arr.length !== 3) return time;
  else return `${arr[0]}:${arr[1]}`;
};

export const calculateLifeToDate = (startDateStr: string): string => {
  const startDate = new Date(startDateStr);
  const currentDate = new Date();

  const yearsDiff = currentDate.getFullYear() - startDate.getFullYear();
  const monthsDiff = currentDate.getMonth() - startDate.getMonth();
  const daysDiff = currentDate.getDate() - startDate.getDate();

  const totalMonths = yearsDiff * 12 + monthsDiff;
  if (yearsDiff === 0 && monthsDiff === 0) {
    return `${daysDiff} روز`;
  }
  if (totalMonths < 12) {
    return `${totalMonths} ماه`;
  } else {
    const years = Math.floor(totalMonths / 12);
    return `${years} سال`;
  }
};
export const checkExpireDate = (startDate: Date | null, expireDate?: Date) => {
  if (!startDate) return;
  return (
    new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate()
    ).getTime() > (expireDate ?? new Date()).getTime()
  );
};

export const convertTimeToDate = (time: string, currentDate: Date) => {
  const date = time.split('|')[0];
  const [h, m] = date.split(':');
  // const currentDate = new Date();

  return new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate(),
    parseInt(h),
    parseInt(m)
  ).getTime();
};
export const getTimeFromDateTime = (dateTime: string | null) => {
  try {
    if (!dateTime) return '-';
    return new Intl.DateTimeFormat('fa', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(dateTime));
  } catch (err) {
    console.log(err);
    return '-';
  }
};
export const parseDateOnlyString = (
  dateStr: string,
  splitor?: string
): Date => {
  const [year, month, day] = dateStr.split(splitor ?? '-').map(Number);
  return new Date(year, month - 1, day);
};
export const getOffsetInDays = (
  targetDate: Date | string,
  sourceDate?: Date
): number => {
  const source = sourceDate ?? new Date();
  const target =
    typeof targetDate === 'string'
      ? parseDateOnlyString(targetDate)
      : targetDate;

  const msInDay = 24 * 60 * 60 * 1000;

  const result = Math.floor((target.getTime() - source.getTime()) / msInDay);
  return result >= 0 ? result : 0;
};
