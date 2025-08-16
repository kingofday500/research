import { Response } from 'modules/Shared/Models';
import { fetcher } from './fetcher';
import * as Sentry from '@sentry/nextjs';
const NOT_FOUND_STATUS = 404;
export const ssrFetcher = async <T>(params: {
  path: string;
  options?: RequestInit;
}): Promise<{
  isOk: boolean;
  statusCode: number;
  notFound: boolean;
  props: Response<T>;
}> => {
  try {
    const req = await fetcher(params.path, params.options);
    if (!req.ok) {
      if (req.status === 400 || Math.floor(req.status / 100) === 5) {
        const err = Error(
          `Request failed for ${params.path} at ${new Date().toISOString()} with status ${req.status}`
        );
        Sentry.captureException(err);
        throw err;
      }
      console.log(
        JSON.stringify({
          status: req.status,
          message: `SSR request failed with status ${req.status} for "${
            params.path
          }" at ${new Date().toISOString()}`,
        })
      );
      //For 410 Errors
      return {
        statusCode: req.status,
        props: {
          isSuccess: false,
          data: null,
          errorMessage: 'خطایی رخ داده است',
        },
        isOk: false,
        notFound: req.status === NOT_FOUND_STATUS,
      };
    }
    const res = (await req.json()) as Response<T>;
    if (!res.isSuccess) {
      const err = Error(
        `SSR response is not successful for "${
          params.path
        }" at ${new Date().toISOString()}`
      );
      Sentry.captureException(err);
      throw err;
    }
    return {
      statusCode: req.status,
      props: res,
      isOk: true,
      notFound: false,
    };
  } catch (err) {
    console.log(
      `SSR request failed for ${
        params.path
      } at ${new Date().toISOString()} with error:  ${err}`
    );
    return {
      statusCode: 0,
      props: {
        isSuccess: false,
        data: null,
        errorMessage: 'خطایی رخ داده است',
      },
      isOk: false,
      notFound: false,
    };
  }
};
