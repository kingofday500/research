import config from 'config';

interface FetcherOptions extends RequestInit {
  timeout?: number;
  queryParams?: Record<string, any>;
  signal?: AbortSignal;
}

const buildUrl = (
  baseUrl: string,
  url: string,
  queryParams?: Record<string, any>
) => {
  let fullUrl = url.startsWith('http') ? url : `${baseUrl}/${url}`;
  if (queryParams) {
    const searchParams = new URLSearchParams();
    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    fullUrl += `?${searchParams.toString()}`;
  }
  return fullUrl;
};

const createFetcher =
  (baseUrl: string) =>
  async <T>(
    url: string,
    options: FetcherOptions = {}
  ): Promise<{ data: T; status: number }> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      options.timeout ?? config.requestTimeout
    );

    try {
      const res = await fetch(buildUrl(baseUrl, url, options.queryParams), {
        ...options,
        signal: options.signal ?? controller.signal,
        credentials: 'include',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
      });

      const contentType = res.headers.get('content-type');
      let body: any = null;
      if (contentType && contentType.includes('application/json')) {
        body = await res.json();
      } else {
        body = await res.text();
      }

      if (!res.ok) {
        throw Object.assign(new Error(body?.errorMessage || res.statusText), {
          status: res.status,
          body,
        });
      }

      return { data: body, status: res.status };
    } finally {
      clearTimeout(timeoutId);
    }
  };

export const apiClientFetcher = createFetcher(
  process.env.NODE_ENV === 'production'
    ? '/backend'
    : `${config.outerNextServerUrl}/api`
);

export const ssoFetcher = createFetcher(`${config.outerNextServerUrl}/api`);
export const apiFetcher = createFetcher(
  process.env.NODE_ENV !== 'production' || config.useMockForAllApis
    ? `${process.env.INNER_NEXT_SERVER_URL}:${process.env.INNER_NEXT_SERVER_PORT}/api`
    : process.env.API_URL || ''
);
