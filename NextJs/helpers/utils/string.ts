import i18n from 'config/i18n';
import { BasicFundData } from 'modules/Fund/Shared/Models';
export interface IFormatNumberOption {
  decimalLength?: number;
  dot?: string;
  lang?: 'fa' | 'en';
  prefix?: string;
  suffix?: string;

}
export interface IthousondSeparatorOption {
  separator?: string;
  dot?: string;
  decimalLength?: number;
  suffix?: string;
  prefix?: string;
  emptyString?: string;
  addPositiveSign?: boolean;
  roundDecimal?: boolean;
}
export const toCamelCase = (input: string) => {
  return `${input[0].toLowerCase()}${input.slice(1)}`;
};
export const shortText = (
  text: string,
  length: number,
  appender?: string
): string => {
  if (!text) return text;
  let textLength = text.length;
  if (textLength > length)
    return text.substring(0, length) + (appender ?? '...');
  return text;
};

export const formatNumber = (
  value: number | null | undefined,
  option?: IFormatNumberOption
) => {
  const options = {
    decimalLength: 2,
    dot: '/',
    lang: 'en',
    prefix: 'ریال',
    ...option,
  };
  if (value === null) return '-';
  let isNegative = value ? value < 0 : false;
  value = Math.abs(value as number);
  if (value === 0) return value.toString();
  let result: string = value.toString();
  let isEn = options.lang === 'en';
  let mainPrefix = '';

  const lessThanThousond = 999,
    thousond = 1000,
    million = 1000000,
    Billion = 1000000000,
    trillion = 1000000000000;

  if (value > lessThanThousond && value < million) {
    result = (value / thousond).toFixed(options.decimalLength);
    mainPrefix = isEn ? 'K' : ` ${i18n.t('thousand')} ${options.prefix}`;
  } else if (value >= million && value < Billion) {
    result = (value / 1000000).toFixed(options.decimalLength);
    mainPrefix = isEn ? 'M' : ` ${i18n.t('million')} ${options.prefix}`;
  } else if (value >= Billion && value < trillion) {
    result = (value / Billion).toFixed(options.decimalLength);
    mainPrefix = isEn ? 'B' : ` ${i18n.t('billion')} ${options.prefix}`;
  } else if (value >= trillion) {
    result = (value / trillion).toFixed(options.decimalLength);
    mainPrefix = isEn
      ? 'T'
      : ` ${i18n.t('thousand')} ${i18n.t('billion')} ${options.prefix}`;
  } else {
    result = value.toFixed(options.decimalLength).toString();
    mainPrefix = isEn ? '' : options.prefix ? ` ${options.prefix}` : '';
  }
  if (result.includes('.') && result.endsWith('.00')) {
    result = Number(result).toFixed(0);
  }

  return `${isEn && isNegative ? '-' : ''}${result}${
    !isEn && isNegative ? '-' : ''
  } ${mainPrefix}${
    isEn ? (options.prefix ? `${options.prefix}` : '') : ''
  }`.replace('.', options.dot ?? '/');
};
export const thousondSeparator = (
  input: number | null | undefined,
  options: IthousondSeparatorOption = {
    separator: ',',
    dot: '/',
    decimalLength: 2,
    emptyString: '-',
    addPositiveSign: false,
    roundDecimal: false,
  }
) => {
  if (typeof input === 'undefined' || input === null)
    return options.emptyString ?? '-';
  let str = input.toString();
  const hasDecimalPart = input % 1 !== 0;
  if (hasDecimalPart) {
    if (options.roundDecimal) {
      let rounded = Math.round(input);
      if (rounded === -0) str = '0';
      else str = rounded.toString();
    } else {
      let rounded = parseFloat(input.toFixed(options.decimalLength ?? 2));
      if (rounded === -0) str = '0';
      else str = rounded.toString();
    }
  }
  let arr = str.split('.');
  return `${options.prefix ?? ''}${
    options.addPositiveSign && input > 0 ? '+' : ''
  }${
    arr[0].replace(/\B(?=(\d{3})+(?!\d))/g, options.separator ?? ',') +
    (arr.length === 2 ? `${options.dot ?? '/'}${arr[1]}` : '')
  }${options.suffix ?? ''}`;
};

export function convertToPageUrl(pageUrl: String) {
  //  convertToPageUrl
  const lowercaseString = pageUrl?.toLowerCase();

  return decodeURI(lowercaseString?.replace(/_/g, '-')) ?? '';
}

export function manageNameFund(fund: Partial<BasicFundData> | undefined) {
  return (fund?.isEtf ? fund?.symbol : (fund?.nickName ?? fund?.name)) ?? '-';
}
export const mergeClass = (
  ...classes: (string | undefined | [boolean, string])[]
) => {
  return classes
    .filter(
      (x) =>
        typeof x !== 'undefined' &&
        x !== null &&
        ((typeof x === 'string' && !!x.trim()) || (Array.isArray(x) && !!x[0]))
    )
    .map((x) => (typeof x === 'string' ? x : x![1]))
    .join(' ');
};
export function convertFaNumberToEng(n: string) {
  return parseFloat(
    n
      .replace(/[\u0660-\u0669]/g, function (c) {
        return (c.charCodeAt(0) - 0x0660).toString();
      })
      .replace(/[\u06f0-\u06f9]/g, function (c) {
        return (c.charCodeAt(0) - 0x06f0).toString();
      })
  );
}
export function convertToFaText(text?: string) {
  if (!text) return text;
  const converions = new Map<string, string>([
    ['q', 'ض'],
    ['w', 'ص'],
    ['e', 'ث'],
    ['r', 'ق'],
    ['t', 'ف'],
    ['y', 'غ'],
    ['u', 'ع'],
    ['i', 'ه'],
    ['o', 'خ'],
    ['p', 'ح'],
    ['a', 'ش'],
    ['s', 'س'],
    ['d', 'ی'],
    ['f', 'ب'],
    ['g', 'ل'],
    ['h', 'ا'],
    ['j', 'ت'],
    ['k', 'ن'],
    ['l', 'م'],
    ['z', 'ظ'],
    ['x', 'ط'],
    ['c', 'ز'],
    ['v', 'ر'],
    ['b', 'ذ'],
    ['n', 'د'],
    ['m', 'ئ'],
    ['C', 'ژ'],
    ['H', 'آ'],
    [',', 'و'],
    ['\\', 'پ'],
    [']', 'چ'],
    ['[', 'ج'],
    ["'", 'گ'],
    [';', 'ک'],
    ['`', 'پ'],
  ]);
  return text
    .split('')
    .map((char) => {
      const eqChar = converions.get(char);
      if (eqChar) return eqChar;
      else return char;
    })
    .join('');
}
export function replacePlaceholders(
  message: string,
  values: { [key: string]: string | number }
) {
  return message.replace(/{(\w+)}/g, (_, key) =>
    values[key] !== undefined ? String(values[key]) : `{${key}}`
  );
}
