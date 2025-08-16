import { AxiosError, AxiosResponse } from 'axios';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { ServerResponse } from 'http';
import { Response } from 'modules/Shared/Models';
import { GetServerSidePropsResult } from 'next';
import addreses from './addresses';

interface SSRRequestHandlerProps<T, R = { [key: string]: unknown }> {
  cache?: {
    maxAge: number;
    revalidate: number;
  };
  resultMapper?: (result: Response<T>) => Promise<R> | R;
  callback: () => Promise<AxiosResponse<Response<T>, unknown>>;
  extraParams?: { [key: string]: unknown };
  featureName?: featuresEnum;
  isNotFound?: (res: Response<T>) => boolean;
  origin?: string;
}
///T: Api Response
///R: Mapper Result
const SSRRequestHandler = async <T, R = { [key: string]: unknown }>(
  res: ServerResponse,
  props: SSRRequestHandlerProps<T, R>
): Promise<
  GetServerSidePropsResult<{
    res?: Response<T> | Awaited<R>;
    statusCode: number;
  }>
> => {
  try {
    if (props.featureName && !isFeatureConfirmed(props.featureName)) {
      return {
        props: {
          statusCode: 404,
        },
        notFound: true,
      };
    }
    let result = await props.callback();
    if (!result.data.isSuccess) {
      console.log('Backend isSuccess=false or incorrect res format: ', result);
      throw new Error(result.data.errorMessage ?? 'Unknown');
      return {
        props: {
          statusCode: 500,
        },
      };
    }
    if (
      result.data.data === null ||
      (props.isNotFound && props.isNotFound(result.data))
    ) {
      return {
        props: {
          statusCode: 404,
        },
        notFound: true,
      };
    }
    if (props.cache) {
      res.setHeader(
        'Cache-Control',
        `public, s-maxage=${props.cache.maxAge}, stale-while-revalidate=${props.cache.revalidate}`
      );
    }
    return {
      props: {
        statusCode: 200,
        res: props.resultMapper
          ? await props.resultMapper(result.data)
          : result.data,
        ...props.extraParams,
      },
    };
  } catch (err) {
    const axiosErr = err as AxiosError;
    res.statusCode = axiosErr.response?.status ?? 500;
    if (Math.ceil(res.statusCode / 100) === 5 || res.statusCode === 400)
      console.log(
        `=== SSR request failed for (${res.req.url}) at (${new Date().toISOString()})`,
        res
      );
    if (res.statusCode === 302) {
      const outerServerUrl = process.env
        .NEXT_PUBLIC_OUTER_NEXT_SERVER_URL as string;
      const origin = props.origin ?? '/';
      const encodedOrigin = encodeURIComponent(origin);
      const loginUrl = `${outerServerUrl}/login?returnUrl=${encodedOrigin}`;
      res.writeHead(302, {
        Location: `${addreses.authSignIn}?returnUrl=${encodeURIComponent(loginUrl)}`,
      });
      res.end();
      return {
        props: {
          res: {
            pageProps: undefined,
            data: null,
            isSuccess: false,
            errorMessage: '',
          },
          statusCode: res.statusCode,
        },
      };
    }
    if (Math.floor(res.statusCode / 100) === 5) {
      throw Error(axiosErr.message);
    }
    return {
      props: {
        res: {
          pageProps: undefined,
          data: null,
          isSuccess: false,
          errorMessage: '',
        },
        statusCode: res.statusCode,
      },
      ...(res.statusCode === 404 ? { notFound: true } : {}),
    };
  }
};

export default SSRRequestHandler;
