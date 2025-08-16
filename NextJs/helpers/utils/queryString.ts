export const convertToQueryString = (obj: any, isAppend?: boolean): string => {
  return (
    (isAppend ? '&' : `?`) +
    Object.keys(obj)
      .filter((k) => obj[k] !== undefined) // Filter out undefined values
      .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(obj[k])}`)
      .join('&')
  );
};
export const convertArrayToQueryString = (
  value?: string | any[],
  key?: string
) => {
  if (typeof value === 'undefined') return '';
  if (!Array.isArray(value)) return encodeURI(`${key}=${value}`);
  else if ((value as any[]).length === 0) return '';
  else if (typeof value[0] !== 'object')
    return encodeURI(value.map((x) => `${key}=${x}`).join('&'));
  else return encodeURI(value.map((x) => `${key}=${x[key ?? '']}`).join('&'));
};

export const changeQueryString = (newUrl: string) => {
  try {
    window.history.replaceState(
      { ...window.history.state, as: newUrl, url: newUrl },
      '',
      newUrl
    );
  } catch (err) {
    console.log(err);
  }
};
export const getQueryStrings = (): { [key: string]: any } => {
  const urlParams = new URLSearchParams(window.location.search);
  return Object.fromEntries(urlParams.entries());
};
export const convertToQueryStrins = (queries: { [key: string]: any }) => {
  return new URLSearchParams(queries).toString();
};
export const replaceUrl = (
  params: { [key: string]: string | string[] },
  mode: 'add' | 'remove' = 'add'
) => {
  const baseUrl = window.location.href.split('?')[0];
  let currentParams = getQueryStrings();
  for (let key in params) {
    delete currentParams[key];
  }
  const newQS = convertToQueryStrins(
    mode === 'add' ? { ...currentParams, ...params } : currentParams
  );
  changeQueryString(`${baseUrl}?${newQS}`);
};
export function convertToRealId(pageUrl: String) {
  const replacedString = pageUrl?.replace(/-/g, '_');
  return replacedString?.toUpperCase() ?? '';
}
export function isIdValid(id: string) {
  return ![/[A-Z]/, /_/].some((x) => x.test(id));
}
