import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import config from 'config';

const onClientSideApiMaskRequest = (
  config: InternalAxiosRequestConfig<any>
): InternalAxiosRequestConfig<any> => {
  return config;
};

const onClientSideApiMaskRequestError = (
  error: AxiosError
): Promise<AxiosError> => {
  //console.error(`[request error] [${JSON.stringify(error)}]`);
  return Promise.reject(error);
};

const onClientSideApiMaskResponse = (
  response: AxiosResponse
): AxiosResponse => {
  //console.info(`[response] [${JSON.stringify(response)}]`);
  return response;
};

const onClientSideApiMaskResponseError = (
  error: AxiosError
): Promise<AxiosError> => {
  // if (error.name !== "CanceledError")
  //   sendReport("error", `${error?.config?.url}-res:${error?.response ? JSON.stringify(error.response) : ""}`);
  return Promise.reject(error);
};

const apiAxiosInstance = axios.create({
  baseURL: process.env.API_URL,
  withCredentials: true,
  timeout: config.requestTimeout,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Credentials': '*',
  },
});
const apiMaskAxiosInstance = axios.create({
  baseURL: `${process.env.INNER_NEXT_SERVER_URL}:${process.env.INNER_NEXT_SERVER_PORT}/api`,
  withCredentials: true,
  timeout: config.requestTimeout,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Credentials': '*',
  },
});
const apiClientSideAxiosInstance = axios.create({
  baseURL: config.backendApiAddressPrefix,
  withCredentials: true,
  timeout: config.requestTimeout,
  maxRedirects: 0,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Credentials': '*',
  },
});
const ssoAxiosInstance = axios.create({
  baseURL: `${config.outerNextServerUrl}/api`,
  withCredentials: true,
  timeout: config.requestTimeout,
  maxRedirects: 0,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Credentials': '*',
  },
});
apiClientSideAxiosInstance.interceptors.request.use(
  onClientSideApiMaskRequest,
  onClientSideApiMaskRequestError
);
apiClientSideAxiosInstance.interceptors.response.use(
  onClientSideApiMaskResponse,
  onClientSideApiMaskResponseError
);
export const ssoAxios =
  // process.env.NODE_ENV !== 'production' || config.useMockForAllApis
  //   ? apiClientSideAxiosInstance
  //   : 
    ssoAxiosInstance;
export const apiAxios =
  process.env.NODE_ENV !== 'production' || config.useMockForAllApis
    ? apiMaskAxiosInstance
    : apiAxiosInstance;
//export const apiMaskAxios = apiMaskAxiosInstance;
export const apiClientAxios = apiClientSideAxiosInstance;
