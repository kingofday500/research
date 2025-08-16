import { AxiosError, AxiosRequestHeaders } from 'axios';
import config from 'config';
import log from 'helpers/utils/log';
import { Response } from 'modules/Shared/Models';
import { NextApiRequest, NextApiResponse } from 'next';
import { apiAxios } from 'config/api';

interface HandleRequestHeaders<T> {
  req: NextApiRequest;
  res: NextApiResponse<Response<T>>;
  mockData?: unknown;
  ignoreMockData?: boolean;
  apiInfo: {
    url: string;
    method?: 'get' | 'post' | 'put' | 'delete';
    body?: { [key: string]: unknown };
    headers?: AxiosRequestHeaders;
  };
  cache?: {
    maxAge: number;
    revalidate: number;
  };
}
const handleRequest = async <T>({
  req,
  res,
  mockData,
  ignoreMockData,
  cache,
  apiInfo,
}: HandleRequestHeaders<T>) => {
  res.removeHeader('Server');
  if (config.useMockForAllApis && !ignoreMockData) {
    res.status(200).json(mockData as Response<T>);
  } else if (process.env.NODE_ENV !== 'development' || ignoreMockData) {
    try {
      let call;
      const cookie = req.headers.cookie;
      switch (apiInfo.method) {
        case 'post':
          call = await apiAxios.post(apiInfo.url, apiInfo.body, {
            headers: {
              Cookie: cookie,
              ...apiInfo.headers,
            },
          });
          break;
        case 'put':
          call = await apiAxios.put(apiInfo.url, apiInfo.body, {
            headers: {
              Cookie: cookie,
              ...apiInfo.headers,
            },
          });
          break;
        case 'delete':
          call = await apiAxios.delete(apiInfo.url, {
            headers: {
              Cookie: cookie,
              ...apiInfo.headers,
            },
          });
          break;
        default:
          call = await apiAxios.get(apiInfo.url, {
            headers: {
              Cookie: cookie,
              ...apiInfo.headers,
            },
          });
          break;
      }
      if (cache) {
        res.setHeader(
          'Cache-Control',
          `public, s-maxage=${cache.maxAge}, stale-while-revalidate=${cache.revalidate}`
        );
      }
      if (call!.status !== 200) log(call);
      const setCookieHeader = call.headers['set-cookie'];
      if (setCookieHeader) {
        res.setHeader('Set-Cookie', setCookieHeader);
      }
      res.status(call!.status).json(call!.data);
    } catch (err) {
      console.log(err);
      const axiosErr = err as AxiosError;
      if (
        axiosErr?.response &&
        axiosErr.response.headers &&
        axiosErr.response.status === 302
      ) {
        const redirectUrl = axiosErr.response.headers.Location;
        if (redirectUrl) {
          res.redirect(redirectUrl);
        }
      }
      res.status(axiosErr?.response?.status ?? 500).json({
        errorMessage: axiosErr?.response?.statusText ?? 'unknown',
        isSuccess: false,
        data: null,
      });
    }
  } else res.status(200).json(mockData as Response<T>);
};
export default handleRequest;
