import { AxiosError } from 'axios';
import { apiAxios } from 'config/api';
import addresses from 'config/api/addresses';
import { Response } from 'modules/Shared/Models';
import { TUserInfoResponse } from 'modules/Shared/Models/Auth';
import type { NextApiRequest, NextApiResponse } from 'next';
const REDIRECT_STATUS = 302;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TUserInfoResponse>>
) {
  try {
    // const outerServerUrl = process.env
    //   .NEXT_PUBLIC_OUTER_NEXT_SERVER_URL as string;
    // const oauthHost = new URL(outerServerUrl).host;
    await apiAxios.post(addresses.authSignInOIDC, req.body, {
      headers: req.headers,
      maxRedirects: 0,
    });
  } catch (error) {
    const err = error as AxiosError;
    if (
      err.response &&
      err.response.status === REDIRECT_STATUS &&
      err.response.headers &&
      err.response.headers.location
    ) {
      // console.log('=== redirecting...');
      const redirectUrl = err.response.headers.location;
      for (const k in err.response.headers) {
        res.setHeader(k, err.response.headers[k]);
      }
      res.redirect(redirectUrl);
    } else {
      const origin = (req.query.returnUrl ??
        `${process.env.NEXT_PUBLIC_OUTER_NEXT_SERVER_URL}`) as string;
      res.redirect(origin);
    }
  }
}
