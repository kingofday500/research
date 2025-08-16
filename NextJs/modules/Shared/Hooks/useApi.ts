import * as Sentry from '@sentry/nextjs';
import config from "config";
import { fetcher } from 'config/api/fetcher';
import { apiClientFetcher, ssoFetcher } from 'config/api/fetcher2';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { clearStorage } from 'helpers/utils/localStorage';
import {
  default as context,
  default as sharedContext,
} from 'modules/Shared/Context';
import { Response } from 'modules/Shared/Models';
import {
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from 'react-kod';
import useCache from './useCache';

interface ActionType {
  get: (url: string, actionOptions?: ActionOptions) => void;
  post: (url: string, data?: unknown, actionOptions?: ActionOptions) => void;
  put: (url: string, data?: unknown, actionOptions?: ActionOptions) => void;
  delete: (url: string, actionOptions?: ActionOptions) => void;
}

interface Options<T, MapedT = void> {
  initialValue?: T;
  initLoading?: boolean;
  customErrorHandler?: (err: Error) => void;
  filter?: (res: T | null) => T;
  checkAuth?: boolean;
  onSuccess?: (res: T | null, data?: any) => void;
  onFailed?: (res: Error, data?: any) => void;
  mapper?: (data: T | null) => MapedT;
  autoGetUrl?: string;
  retryDelay?: number;
  cachingLifeTimeInSeconds?: number;
  isSso?: boolean;
}

interface ActionOptions {
  abourtSignal?: AbortSignal;
  retryCount?: number;
  cachingLifeTimeInSeconds?: number;
}

const useApi = <T, MapedT = never>(
  options?: Options<T, MapedT>
): [
  ActionType,
  boolean,
  T | MapedT | null,
  Dispatch<SetStateAction<T | MapedT | null>>,
] => {
  const [loading, toggle] = useState<boolean>(
    (options?.initLoading ?? Boolean(options?.autoGetUrl)) || false
  );
  const toast = useToast();
  const cache = useCache();
  const [data, setData] = useState<T | MapedT | null>(
    options?.mapper && options.initialValue
      ? options?.mapper(options?.initialValue ?? null)
      : (options?.initialValue ?? null)
  );

  const { setAuthModalInfo } = useContext(sharedContext);
  const { t } = useTranslation();
  const ctx = useContext(context);

  const afterCall = (result: T | null, params?: any) => {
    let filteredData = options?.filter ? options?.filter(result) : result;
    let mapedData = options?.mapper
      ? options?.mapper(filteredData)
      : filteredData;
    setData(mapedData);
    options?.onSuccess?.(filteredData, params);
  };

  const errorHandler = ({
    err,
    statusCode,
    retryOptions,
  }: {
    err: Error;
    statusCode?: number;
    retryOptions?: {
      url: string;
      action: () => Promise<{ data: Response<T>; status: number }>;
      actionOptions?: ActionOptions;
    };
  }) => {
    if (statusCode === 401) {
      ctx.login(null);
      clearStorage();
      toggle(false);
      return;
    }
    if (
      statusCode &&
      (statusCode === 400 || Math.floor(statusCode / 100) === 5)
    ) {
      Sentry.captureException(err, {
        extra: {
          time: new Date().toISOString(),
          url: retryOptions?.url,
          statusCode: statusCode,
        },
      });
    }
    if (
      retryOptions &&
      statusCode &&
      Math.floor(statusCode / 100) === 5 &&
      (retryOptions.actionOptions?.retryCount ?? 0) > 0
    ) {
      setTimeout(() => mutateAction(retryOptions), options?.retryDelay ?? 1500);
      return;
    }
    if (!options?.customErrorHandler) {
      toast.error({
        title: t('error'),
        message: statusCode ? t('unknownError') : err.message,
      });
    } else options?.customErrorHandler(err);
    toggle(false);
  };

  const mutateAction = async ({
    url,
    action,
    params,
    actionOptions = { retryCount: 3 },
  }: {
    url: string;
    action: () => Promise<{ data: Response<T>; status: number }>;
    params?: any;
    actionOptions?: ActionOptions;
  }) => {
    if (options?.checkAuth && !ctx?.auth) {
      setAuthModalInfo({ isOpen: true });
      return;
    }
    toggle(true);

    const retryEnabled =
      actionOptions &&
      actionOptions?.retryCount &&
      actionOptions?.retryCount > 0;

    try {
      // Check cache
      if (
        actionOptions?.cachingLifeTimeInSeconds &&
        isFeatureConfirmed(featuresEnum.client_side_caching)
      ) {
        let cachedResponse = await cache.get(url);
        if (cachedResponse) {
          afterCall(cachedResponse, { url });
          toggle(false);
          return;
        }
      }

      let result = await action();

      if (result.data.isSuccess) {
        if (actionOptions?.cachingLifeTimeInSeconds) {
          cache.add(
            url,
            result.data.data,
            actionOptions.cachingLifeTimeInSeconds
          );
        }
        afterCall(
          result.data.data,
          params
            ? params
            : {
                url,
              }
        );
        toggle(false);
      } else {
        let jsError = new Error(result.data.errorMessage || t('unknownError'));
        errorHandler({
          err: jsError,
          retryOptions: retryEnabled
            ? {
                url,
                action,
                actionOptions: {
                  ...actionOptions,
                  retryCount: (actionOptions?.retryCount ?? 1) - 1,
                },
              }
            : undefined,
        });
        options?.onFailed?.(jsError);
      }
    } catch (err: any) {
      console.log(`Error in api: ${url}`);
      if (err.name === 'AbortError') return;

      let jsError = new Error(err.message || 'Request failed');
      const statusCode = err.status;

      errorHandler({
        err: jsError,
        statusCode: statusCode,
        retryOptions: retryEnabled
          ? {
              url,
              action,
              actionOptions: {
                ...actionOptions,
                retryCount: [401, 302, 301, 429].includes(statusCode ?? 200)
                  ? 0
                  : (actionOptions?.retryCount ?? 1) - 1,
              },
            }
          : undefined,
      });
      options?.onFailed?.(jsError);
    } finally {
      if (!retryEnabled) toggle(false);
    }
  };

  const mutate: ActionType = {
    get: async (url: string, actionOptions?: ActionOptions) =>
      await mutateAction({
        url,
        action: async()  =>{ 
          try { 
            const req =await fetcher(options?.isSso ? `${config.authApiAddressPrefix}${url}` :
          `${config.backendApiAddressPrefix}${url}`);
          if(req.ok)
            {
        return await req.json();
            } else{
              
            }
          } 
          catch(err) {

          }

         
        },
        actionOptions: {
          ...actionOptions,
          retryCount:
            typeof actionOptions?.retryCount === 'undefined'
              ? 5
              : actionOptions?.retryCount,
        },
      }),
    post: async (url: string, params: any, actionOptions?: ActionOptions) =>
      await mutateAction({
        url,
        params,
        action: () =>
          (options?.isSso ? ssoFetcher : apiClientFetcher)<Response<T>>(url, {
            method: 'POST',
            body: JSON.stringify(params),
            signal: actionOptions?.abourtSignal,
          }),
        actionOptions: {
          ...actionOptions,
          retryCount:
            typeof actionOptions?.retryCount === 'undefined'
              ? 5
              : actionOptions?.retryCount,
        },
      }),
    put: async (url: string, params: any, actionOptions?: ActionOptions) =>
      await mutateAction({
        url,
        params,
        action: () =>
          (options?.isSso ? ssoFetcher : apiClientFetcher)<Response<T>>(url, {
            method: 'PUT',
            body: JSON.stringify(params),
            signal: actionOptions?.abourtSignal,
          }),
        actionOptions: {
          ...actionOptions,
          retryCount:
            typeof actionOptions?.retryCount === 'undefined'
              ? 5
              : actionOptions?.retryCount,
        },
      }),
    delete: async (url: string, actionOptions?: ActionOptions) =>
      await mutateAction({
        url,
        action: () =>
          (options?.isSso ? ssoFetcher : apiClientFetcher)<Response<T>>(url, {
            method: 'DELETE',
            signal: actionOptions?.abourtSignal,
          }),
        actionOptions: {
          ...actionOptions,
          retryCount:
            typeof actionOptions?.retryCount === 'undefined'
              ? 5
              : actionOptions?.retryCount,
        },
      }),
  };

  useEffect(() => {
    if (options?.autoGetUrl) {
      mutate.get(options.autoGetUrl, {
        cachingLifeTimeInSeconds: options.cachingLifeTimeInSeconds,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [mutate, loading, data, setData];
};

export default useApi;
