import addresses from 'config/api/addresses';
import homeMockData from 'config/api/mockData/landing/baseInfo2.json';
import handleRequest2 from 'config/api/requestHandler2';
import { THomeResponse } from 'modules/Home2/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<THomeResponse>>
) {
  await handleRequest2<THomeResponse>({
    req,
    res,
    apiInfo: {
      url: addresses.landingBaseInfo,
    },
    mockData: homeMockData,
    cache: {
      maxAge: 60,
      revalidate: 120,
    },
  });
}
