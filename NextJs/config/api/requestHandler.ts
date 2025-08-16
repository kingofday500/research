import { AxiosError, AxiosResponse } from 'axios';
import config from 'config';
import { Response } from 'modules/Shared/Models';
import { NextApiRequest, NextApiResponse } from 'next';

const handleRequest = async <T>(
  req: NextApiRequest,
  res: NextApiResponse<Response<T>>,
  callback: () => Promise<AxiosResponse<Response<T>, unknown>>,
  mockData?: unknown,
  ignoreMockData?: boolean
) => {
  res.removeHeader('Server');
  if (config.useMockForAllApis && !ignoreMockData)
    res.status(200).json(mockData as Response<T>);
  else if (process.env.NODE_ENV !== 'development' || ignoreMockData) {
    try {
      let call = await callback();
      const setCookieHeader = call.headers['set-cookie'];
      if (setCookieHeader) {
        // Set the cookie in the response to the client
        res.setHeader('Set-Cookie', setCookieHeader);
      }
      if (call.status !== 200) console.log(call);
      res.status(call.status).json(call.data);
    } catch (err) {
      console.log(err);
      const axiosErr = err as AxiosError;
      res.status(axiosErr?.response?.status ?? 500).json({
        errorMessage: axiosErr?.response?.statusText ?? 'unknown',
        isSuccess: false,
        data: null,
      });
    }
  } else res.status(200).json(mockData as Response<T>);
};
export default handleRequest;
