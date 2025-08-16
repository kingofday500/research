import config from 'config';

export const fetcher = (path: string, options?: RequestInit) => {
  if (!options) {
    options = {};
  }
  options.signal = options.signal ?? AbortSignal.timeout(config.requestTimeout);
  return fetch(`${process.env.API_URL}${path}`, options);
};
